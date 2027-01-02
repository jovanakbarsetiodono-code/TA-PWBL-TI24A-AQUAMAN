import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { normalizeCategorySlug } from '../common/utils/category-slug';
import { toSlug } from '../common/utils/slug';
import type { Prisma } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import type { CreateProductDto } from './dto/create-product.dto';
import type { UpdateProductDto } from './dto/update-product.dto';

const PRODUCT_ID_REGEX = /^[A-Z]{2}[0-9]{2}[A-Z]$/;

export interface FindProductsQuery {
  category?: string;
  kategori?: string;
  q?: string;
  search?: string;
  sort?: string;
  limit?: string;
  includeInactive?: string;
}

const PRODUCT_SORT_OPTIONS: Record<string, Prisma.ProductOrderByWithRelationInput> = {
  sold: { sold: 'desc' },
  terlaris: { sold: 'desc' },
  rating: { rating: 'desc' },
  price_asc: { price: 'asc' },
  termurah: { price: 'asc' },
  price_desc: { price: 'desc' },
  termahal: { price: 'desc' },
  newest: { createdAt: 'desc' },
  terbaru: { createdAt: 'desc' },
};

@Injectable()
export class ProductsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(query: FindProductsQuery) {
    const where: Prisma.ProductWhereInput = {};

    if (query.includeInactive !== 'true') {
      where.isActive = true;
    }

    const categoryFilter = (query.category ?? query.kategori)?.trim();
    if (categoryFilter && categoryFilter.toLowerCase() !== 'semua') {
      const numericId = Number(categoryFilter);
      if (Number.isInteger(numericId) && numericId > 0) {
        where.categoryId = numericId;
      } else {
        where.category = {
          slug: normalizeCategorySlug(categoryFilter),
        };
      }
    }

    const search = (query.q ?? query.search)?.trim();
    if (search) {
      where.OR = [
        { id: { contains: search, mode: 'insensitive' } },
        { name: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
      ];
    }

    const sortKey = query.sort?.trim().toLowerCase() ?? '';
    const orderBy: Prisma.ProductOrderByWithRelationInput =
      PRODUCT_SORT_OPTIONS[sortKey] ?? { id: 'asc' };

    const parsedLimit = Number(query.limit);
    const take =
      Number.isInteger(parsedLimit) && parsedLimit > 0 ? parsedLimit : undefined;

    const data = await this.prisma.product.findMany({
      where,
      orderBy,
      take,
      include: {
        category: {
          select: {
            id: true,
            name: true,
            slug: true,
          },
        },
      },
    });

    return {
      message: 'Daftar produk berhasil diambil',
      totalProducts: data.length,
      data,
    };
  }

  async findOne(id: string) {
    const productId = id.trim().toUpperCase();
    const data = await this.prisma.product.findUnique({
      where: { id: productId },
      include: {
        category: {
          select: {
            id: true,
            name: true,
            slug: true,
          },
        },
      },
    });

    if (!data) {
      throw new NotFoundException(`Produk dengan kode ${productId} tidak ditemukan`);
    }

    return {
      message: 'Detail produk berhasil diambil',
      data,
    };
  }

  async create(dto: CreateProductDto) {
    const id = typeof dto?.id === 'string' ? dto.id.trim().toUpperCase() : '';
    if (!PRODUCT_ID_REGEX.test(id)) {
      throw new BadRequestException(
        'ID produk wajib 5 karakter: 2 huruf inisial + 2 angka + 1 huruf merek/jenis (contoh: PS02K, MK01P)',
      );
    }

    const name = typeof dto?.name === 'string' ? dto.name.trim() : '';
    if (!name) {
      throw new BadRequestException('Nama produk wajib diisi');
    }

    const price = Number(dto?.price);
    if (!Number.isInteger(price) || price <= 0) {
      throw new BadRequestException('Harga produk wajib bilangan bulat lebih dari 0');
    }

    let oldPrice: number | null = null;
    if (dto?.oldPrice !== undefined && dto.oldPrice !== null) {
      const parsedOldPrice = Number(dto.oldPrice);
      if (!Number.isInteger(parsedOldPrice) || parsedOldPrice <= 0) {
        throw new BadRequestException('Harga lama wajib bilangan bulat lebih dari 0');
      }
      oldPrice = parsedOldPrice;
    }

    let stock = 0;
    if (dto?.stock !== undefined) {
      const parsedStock = Number(dto.stock);
      if (!Number.isInteger(parsedStock) || parsedStock < 0) {
        throw new BadRequestException('Stok produk wajib bilangan bulat minimal 0');
      }
      stock = parsedStock;
    }

    const categoryId = Number(dto?.categoryId);
    if (!Number.isInteger(categoryId) || categoryId <= 0) {
      throw new BadRequestException('categoryId wajib diisi dengan angka yang valid');
    }

    const rawSlug =
      typeof dto?.slug === 'string' && dto.slug.trim() ? dto.slug : name;
    const slug = toSlug(rawSlug);
    if (!slug) {
      throw new BadRequestException('Slug produk tidak valid');
    }

    const category = await this.prisma.category.findUnique({
      where: { id: categoryId },
    });
    if (!category) {
      throw new NotFoundException(`Kategori dengan id ${categoryId} tidak ditemukan`);
    }

    const duplicate = await this.prisma.product.findFirst({
      where: {
        OR: [{ id }, { slug }],
      },
    });
    if (duplicate) {
      throw new ConflictException('Kode ID atau slug produk sudah digunakan');
    }

    const data = await this.prisma.product.create({
      data: {
        id,
        name,
        slug,
        description:
          typeof dto?.description === 'string' && dto.description.trim()
            ? dto.description.trim()
            : null,
        price,
        oldPrice,
        stock,
        image:
          typeof dto?.image === 'string' && dto.image.trim()
            ? dto.image.trim()
            : null,
        badge:
          typeof dto?.badge === 'string' && dto.badge.trim()
            ? dto.badge.trim()
            : null,
        isActive: dto?.isActive ?? true,
        categoryId,
      },
      include: {
        category: {
          select: {
            id: true,
            name: true,
            slug: true,
          },
        },
      },
    });

    return {
      message: 'Produk berhasil ditambahkan',
      data,
    };
  }

  async update(id: string, dto: UpdateProductDto) {
    const productId = id.trim().toUpperCase();
    const existing = await this.prisma.product.findUnique({
      where: { id: productId },
    });
    if (!existing) {
      throw new NotFoundException(`Produk dengan kode ${productId} tidak ditemukan`);
    }

    const updateData: Prisma.ProductUncheckedUpdateInput = {};

    if (dto?.name !== undefined) {
      const name = typeof dto.name === 'string' ? dto.name.trim() : '';
      if (!name) {
        throw new BadRequestException('Nama produk tidak boleh kosong');
      }
      updateData.name = name;
    }

    if (dto?.slug !== undefined) {
      const slug = typeof dto.slug === 'string' ? toSlug(dto.slug) : '';
      if (!slug) {
        throw new BadRequestException('Slug produk tidak valid');
      }
      const duplicateSlug = await this.prisma.product.findFirst({
        where: { id: { not: productId }, slug },
      });
      if (duplicateSlug) {
        throw new ConflictException('Slug produk sudah digunakan');
      }
      updateData.slug = slug;
    }

    if (dto?.description !== undefined) {
      updateData.description =
        typeof dto.description === 'string' && dto.description.trim()
          ? dto.description.trim()
          : null;
    }

    if (dto?.price !== undefined) {
      const price = Number(dto.price);
      if (!Number.isInteger(price) || price <= 0) {
        throw new BadRequestException('Harga produk wajib bilangan bulat lebih dari 0');
      }
      updateData.price = price;
    }

    if (dto?.oldPrice !== undefined) {
      if (dto.oldPrice === null) {
        updateData.oldPrice = null;
      } else {
        const oldPrice = Number(dto.oldPrice);
        if (!Number.isInteger(oldPrice) || oldPrice <= 0) {
          throw new BadRequestException('Harga lama wajib bilangan bulat lebih dari 0');
        }
        updateData.oldPrice = oldPrice;
      }
    }

    if (dto?.stock !== undefined) {
      const stock = Number(dto.stock);
      if (!Number.isInteger(stock) || stock < 0) {
        throw new BadRequestException('Stok produk wajib bilangan bulat minimal 0');
      }
      updateData.stock = stock;
    }

    if (dto?.sold !== undefined) {
      const sold = Number(dto.sold);
      if (!Number.isInteger(sold) || sold < 0) {
        throw new BadRequestException('Jumlah terjual wajib bilangan bulat minimal 0');
      }
      updateData.sold = sold;
    }

    if (dto?.rating !== undefined) {
      const rating = Number(dto.rating);
      if (!Number.isFinite(rating) || rating < 0 || rating > 5) {
        throw new BadRequestException('Rating produk wajib angka antara 0 sampai 5');
      }
      updateData.rating = Number(rating.toFixed(1));
    }

    if (dto?.image !== undefined) {
      updateData.image =
        typeof dto.image === 'string' && dto.image.trim()
          ? dto.image.trim()
          : null;
    }

    if (dto?.badge !== undefined) {
      updateData.badge =
        typeof dto.badge === 'string' && dto.badge.trim()
          ? dto.badge.trim()
          : null;
    }

    if (dto?.isActive !== undefined) {
      if (typeof dto.isActive !== 'boolean') {
        throw new BadRequestException('isActive wajib bernilai boolean');
      }
      updateData.isActive = dto.isActive;
    }

    if (dto?.categoryId !== undefined) {
      const categoryId = Number(dto.categoryId);
      if (!Number.isInteger(categoryId) || categoryId <= 0) {
        throw new BadRequestException('categoryId wajib angka yang valid');
      }
      const category = await this.prisma.category.findUnique({
        where: { id: categoryId },
      });
      if (!category) {
        throw new NotFoundException(`Kategori dengan id ${categoryId} tidak ditemukan`);
      }
      updateData.categoryId = categoryId;
    }

    if (Object.keys(updateData).length === 0) {
      throw new BadRequestException('Tidak ada data yang diperbarui');
    }

    const data = await this.prisma.product.update({
      where: { id: productId },
      data: updateData,
      include: {
        category: {
          select: {
            id: true,
            name: true,
            slug: true,
          },
        },
      },
    });

    return {
      message: 'Produk berhasil diperbarui',
      data,
    };
  }

  async remove(id: string) {
    const productId = id.trim().toUpperCase();
    const existing = await this.prisma.product.findUnique({
      where: { id: productId },
      include: {
        _count: {
          select: { orderItems: true },
        },
      },
    });

    if (!existing) {
      throw new NotFoundException(`Produk dengan kode ${productId} tidak ditemukan`);
    }

    if (existing._count.orderItems > 0) {
      throw new ConflictException(
        'Produk tidak dapat dihapus karena sudah tercatat pada transaksi pesanan. Nonaktifkan via isActive=false.',
      );
    }

    await this.prisma.product.delete({ where: { id: productId } });

    return {
      message: 'Produk berhasil dihapus',
      data: { id: productId },
    };
  }
}
