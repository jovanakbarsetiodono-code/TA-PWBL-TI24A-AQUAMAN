import {
  BadRequestException,
  ConflictException,
  Injectable,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import type { CreateCategoryDto } from './dto/create-category.dto';

function toSlug(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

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
}
