import { Injectable, NotFoundException } from '@nestjs/common';
import type { Prisma } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';

export interface FindCatpediaQuery {
  breed?: string;
  q?: string;
  search?: string;
}

@Injectable()
export class CatpediaService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(query: FindCatpediaQuery) {
    const where: Prisma.CatpediaArticleWhereInput = { isPublished: true };

    const breed = query.breed?.trim();
    if (breed) {
      where.breed = { contains: breed, mode: 'insensitive' };
    }

    const search = (query.q ?? query.search)?.trim();
    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { breed: { contains: search, mode: 'insensitive' } },
        { summary: { contains: search, mode: 'insensitive' } },
      ];
    }

    const data = await this.prisma.catpediaArticle.findMany({
      where,
      orderBy: { id: 'asc' },
    });

    return {
      message: 'Daftar artikel Catpedia berhasil diambil',
      totalArticles: data.length,
      data,
    };
  }

  async findOne(idOrSlug: string) {
    const raw = idOrSlug.trim();
    const numericId = Number(raw);
    const isId = Number.isInteger(numericId) && numericId > 0;

    const data = await this.prisma.catpediaArticle.findUnique({
      where: isId ? { id: numericId } : { slug: raw.toLowerCase() },
    });

    if (!data) {
      throw new NotFoundException(`Artikel Catpedia "${raw}" tidak ditemukan`);
    }

    return {
      message: 'Detail artikel Catpedia berhasil diambil',
      data,
    };
  }
}
