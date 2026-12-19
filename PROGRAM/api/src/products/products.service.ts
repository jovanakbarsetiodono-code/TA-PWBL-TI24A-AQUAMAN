import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { toSlug } from '../common/utils/slug';
import type { Prisma } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import type { CreateProductDto } from './dto/create-product.dto';

const PRODUCT_ID_REGEX = /^[A-Z]{2}[0-9]{2}[A-Z]$/;

export interface FindProductsQuery {
  category?: string;
  q?: string;
  includeInactive?: string;
}

@Injectable()
export class ProductsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(query: FindProductsQuery) {
    const where: Prisma.ProductWhereInput = {};

    if (query.includeInactive !== 'true') {
      where.isActive = true;
    }

    const categoryFilter = query.category?.trim();
    if (categoryFilter) {
      const numericId = Number(categoryFilter);
      if (Number.isInteger(numericId) && numericId > 0) {
        where.categoryId = numericId;
      } else {
        where.category = {
          slug: categoryFilter.toLowerCase(),
        };
      }
    }

    const search = query.q?.trim();
    if (search) {
      where.OR = [
        { id: { contains: search, mode: 'insensitive' } },
        { name: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
      ];
    }

    const data = await this.prisma.product.findMany({
      where,
      orderBy: { id: 'asc' },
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
}
