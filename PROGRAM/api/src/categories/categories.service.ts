import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { normalizeCategorySlug } from '../common/utils/category-slug';
import { toSlug } from '../common/utils/slug';
import type { CreateCategoryDto } from './dto/create-category.dto';
import type { UpdateCategoryDto } from './dto/update-category.dto';

@Injectable()
export class CategoriesService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    const data = await this.prisma.category.findMany({
      orderBy: { id: 'asc' },
      include: {
        _count: {
          select: { products: true },
        },
        products: {
          where: { isActive: true },
          orderBy: { id: 'asc' },
          select: {
            id: true,
            name: true,
            price: true,
            stock: true,
            image: true,
          },
        },
      },
    });

    return {
      message: 'Daftar kategori berhasil diambil',
      totalCategories: data.length,
      data,
    };
  }

  async findOne(idOrSlug: string) {
    const raw = idOrSlug.trim();
    const numericId = Number(raw);
    const isId = Number.isInteger(numericId) && numericId > 0;

    const data = await this.prisma.category.findUnique({
      where: isId ? { id: numericId } : { slug: normalizeCategorySlug(raw) },
      include: {
        _count: {
          select: { products: true },
        },
        products: {
          where: { isActive: true },
          orderBy: { id: 'asc' },
          select: {
            id: true,
            name: true,
            price: true,
            stock: true,
            image: true,
          },
        },
      },
    });

    if (!data) {
      throw new NotFoundException(`Kategori "${raw}" tidak ditemukan`);
    }

    return {
      message: 'Detail kategori berhasil diambil',
      data,
    };
  }

  async create(dto: CreateCategoryDto) {
    const name = typeof dto?.name === 'string' ? dto.name.trim() : '';
    if (!name) {
      throw new BadRequestException('Nama kategori wajib diisi');
    }

    const rawSlug =
      typeof dto?.slug === 'string' && dto.slug.trim() ? dto.slug : name;
    const slug = toSlug(rawSlug);
    if (!slug) {
      throw new BadRequestException('Slug kategori tidak valid');
    }

    const image =
      typeof dto?.image === 'string' && dto.image.trim()
        ? dto.image.trim()
        : null;

    const existing = await this.prisma.category.findFirst({
      where: {
        OR: [{ name }, { slug }],
      },
    });

    if (existing) {
      throw new ConflictException('Nama atau slug kategori sudah digunakan');
    }

    const data = await this.prisma.category.create({
      data: {
        name,
        slug,
        image,
      },
    });

    return {
      message: 'Kategori berhasil dibuat',
      data,
    };
  }

  async update(id: number, dto: UpdateCategoryDto) {
    const existing = await this.prisma.category.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException('Kategori tidak ditemukan');
    }

    const updateData: { name?: string; slug?: string; image?: string | null } =
      {};

    if (dto?.name !== undefined) {
      const name = typeof dto.name === 'string' ? dto.name.trim() : '';
      if (!name) {
        throw new BadRequestException('Nama kategori tidak boleh kosong');
      }
      updateData.name = name;
    }

    if (dto?.slug !== undefined) {
      const slug = typeof dto.slug === 'string' ? toSlug(dto.slug) : '';
      if (!slug) {
        throw new BadRequestException('Slug kategori tidak valid');
      }
      updateData.slug = slug;
    }

    if (dto?.image !== undefined) {
      updateData.image =
        typeof dto.image === 'string' && dto.image.trim()
          ? dto.image.trim()
          : null;
    }

    if (Object.keys(updateData).length === 0) {
      throw new BadRequestException('Tidak ada data yang diperbarui');
    }

    const conflictFilters: Array<{ name?: string; slug?: string }> = [];
    if (updateData.name) conflictFilters.push({ name: updateData.name });
    if (updateData.slug) conflictFilters.push({ slug: updateData.slug });

    if (conflictFilters.length > 0) {
      const duplicate = await this.prisma.category.findFirst({
        where: {
          id: { not: id },
          OR: conflictFilters,
        },
      });
      if (duplicate) {
        throw new ConflictException('Nama atau slug kategori sudah digunakan');
      }
    }

    const data = await this.prisma.category.update({
      where: { id },
      data: updateData,
    });

    return {
      message: 'Kategori berhasil diperbarui',
      data,
    };
  }

  async remove(id: number) {
    const existing = await this.prisma.category.findUnique({
      where: { id },
      include: {
        _count: {
          select: { products: true },
        },
      },
    });

    if (!existing) {
      throw new NotFoundException('Kategori tidak ditemukan');
    }

    if (existing._count.products > 0) {
      throw new ConflictException(
        'Kategori tidak dapat dihapus karena masih memiliki produk',
      );
    }

    await this.prisma.category.delete({ where: { id } });

    return {
      message: 'Kategori berhasil dihapus',
      data: { id },
    };
  }
}
