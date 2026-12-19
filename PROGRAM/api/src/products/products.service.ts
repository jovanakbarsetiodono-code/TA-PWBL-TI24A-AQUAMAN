import { Injectable, NotFoundException } from '@nestjs/common';
import type { Prisma } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';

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
}
