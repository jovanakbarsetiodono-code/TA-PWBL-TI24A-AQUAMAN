import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { toSlug } from '../common/utils/slug';
import type { Prisma } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import type { CreateCatpediaDto } from './dto/create-catpedia.dto';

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

  async create(dto: CreateCatpediaDto) {
    const title = typeof dto?.title === 'string' ? dto.title.trim() : '';
    if (!title) {
      throw new BadRequestException('Judul artikel Catpedia wajib diisi');
    }

    const summary = typeof dto?.summary === 'string' ? dto.summary.trim() : '';
    if (!summary) {
      throw new BadRequestException('Ringkasan artikel wajib diisi');
    }

    const content = typeof dto?.content === 'string' ? dto.content.trim() : '';
    if (!content) {
      throw new BadRequestException('Isi konten artikel wajib diisi');
    }

    const rawSlug =
      typeof dto?.slug === 'string' && dto.slug.trim() ? dto.slug : title;
    const slug = toSlug(rawSlug);
    if (!slug) {
      throw new BadRequestException('Slug artikel tidak valid');
    }

    const duplicate = await this.prisma.catpediaArticle.findUnique({
      where: { slug },
      select: { id: true },
    });
    if (duplicate) {
      throw new ConflictException('Slug artikel Catpedia sudah digunakan');
    }

    const data = await this.prisma.catpediaArticle.create({
      data: {
        title,
        slug,
        breed:
          typeof dto?.breed === 'string' && dto.breed.trim()
            ? dto.breed.trim()
            : null,
        summary,
        content,
        image:
          typeof dto?.image === 'string' && dto.image.trim()
            ? dto.image.trim()
            : null,
        isPublished: dto?.isPublished ?? true,
      },
    });

    return {
      message: 'Artikel Catpedia berhasil ditambahkan',
      data,
    };
  }
}
