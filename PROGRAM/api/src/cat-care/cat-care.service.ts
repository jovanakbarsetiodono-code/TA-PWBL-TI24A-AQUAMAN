import { Injectable, NotFoundException } from '@nestjs/common';
import type { Prisma } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';

export interface FindCatCareQuery {
  topic?: string;
  q?: string;
  search?: string;
}

@Injectable()
export class CatCareService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(query: FindCatCareQuery) {
    const where: Prisma.CatCareTipWhereInput = { isPublished: true };

    const topic = query.topic?.trim();
    if (topic) {
      where.topic = { contains: topic, mode: 'insensitive' };
    }

    const search = (query.q ?? query.search)?.trim();
    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { topic: { contains: search, mode: 'insensitive' } },
        { summary: { contains: search, mode: 'insensitive' } },
      ];
    }

    const data = await this.prisma.catCareTip.findMany({
      where,
      orderBy: { id: 'asc' },
    });

    return {
      message: 'Daftar panduan Cat Care berhasil diambil',
      totalTips: data.length,
      data,
    };
  }

  async findOne(idOrSlug: string) {
    const raw = idOrSlug.trim();
    const numericId = Number(raw);
    const isId = Number.isInteger(numericId) && numericId > 0;

    const data = await this.prisma.catCareTip.findUnique({
      where: isId ? { id: numericId } : { slug: raw.toLowerCase() },
    });

    if (!data) {
      throw new NotFoundException(`Panduan Cat Care "${raw}" tidak ditemukan`);
    }

    return {
      message: 'Detail panduan Cat Care berhasil diambil',
      data,
    };
  }
}
