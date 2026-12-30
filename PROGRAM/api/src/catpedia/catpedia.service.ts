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
import type { UpdateCatpediaDto } from './dto/update-catpedia.dto';

export interface FindCatpediaQuery {
  breed?: string;
  q?: string;
  search?: string;
}

function normalizeParagraphs(input: string | string[]): string[] {
  if (Array.isArray(input)) {
    return input
      .map((item) => (typeof item === 'string' ? item.trim() : ''))
      .filter(Boolean);
  }
  if (typeof input === 'string') {
    return input
      .split(/\n+/)
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
}

@Injectable()
export class CatpediaService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(query: FindCatpediaQuery) {
    const where: Prisma.CatpediaArticleWhereInput = { isPublished: true };

    const breed = query.breed?.trim();
    if (breed) {
      where.category = { contains: breed, mode: 'insensitive' };
    }

    const search = (query.q ?? query.search)?.trim();
    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { category: { contains: search, mode: 'insensitive' } },
        { excerpt: { contains: search, mode: 'insensitive' } },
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

    const excerptSource = dto?.excerpt ?? dto?.summary;
    const excerpt = typeof excerptSource === 'string' ? excerptSource.trim() : '';
    if (!excerpt) {
      throw new BadRequestException('Ringkasan (excerpt) artikel wajib diisi');
    }

    const content = normalizeParagraphs(dto?.content);
    if (content.length === 0) {
      throw new BadRequestException('Isi konten artikel wajib diisi');
    }

    const category =
      typeof dto?.category === 'string' && dto.category.trim()
        ? dto.category.trim()
        : 'Perawatan';

    const readTime =
      typeof dto?.readTime === 'string' && dto.readTime.trim()
        ? dto.readTime.trim()
        : '3 menit baca';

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
        category,
        excerpt,
        readTime,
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

  async update(id: number, dto: UpdateCatpediaDto) {
    const existing = await this.prisma.catpediaArticle.findUnique({
      where: { id },
    });
    if (!existing) {
      throw new NotFoundException(`Artikel Catpedia dengan id ${id} tidak ditemukan`);
    }

    const updateData: Prisma.CatpediaArticleUpdateInput = {};

    if (dto?.title !== undefined) {
      const title = typeof dto.title === 'string' ? dto.title.trim() : '';
      if (!title) {
        throw new BadRequestException('Judul artikel Catpedia tidak boleh kosong');
      }
      updateData.title = title;
    }

    if (dto?.slug !== undefined) {
      const slug = typeof dto.slug === 'string' ? toSlug(dto.slug) : '';
      if (!slug) {
        throw new BadRequestException('Slug artikel tidak valid');
      }
      const duplicate = await this.prisma.catpediaArticle.findFirst({
        where: { id: { not: id }, slug },
        select: { id: true },
      });
      if (duplicate) {
        throw new ConflictException('Slug artikel Catpedia sudah digunakan');
      }
      updateData.slug = slug;
    }

    if (dto?.category !== undefined) {
      const category = typeof dto.category === 'string' ? dto.category.trim() : '';
      if (!category) {
        throw new BadRequestException('Kategori artikel tidak boleh kosong');
      }
      updateData.category = category;
    }

    const excerptSource = dto?.excerpt !== undefined ? dto.excerpt : dto?.summary;
    if (excerptSource !== undefined) {
      const excerpt = typeof excerptSource === 'string' ? excerptSource.trim() : '';
      if (!excerpt) {
        throw new BadRequestException('Ringkasan (excerpt) artikel tidak boleh kosong');
      }
      updateData.excerpt = excerpt;
    }

    if (dto?.readTime !== undefined) {
      const readTime = typeof dto.readTime === 'string' ? dto.readTime.trim() : '';
      if (!readTime) {
        throw new BadRequestException('Waktu baca (readTime) tidak boleh kosong');
      }
      updateData.readTime = readTime;
    }

    if (dto?.content !== undefined) {
      const content = normalizeParagraphs(dto.content);
      if (content.length === 0) {
        throw new BadRequestException('Isi konten artikel tidak boleh kosong');
      }
      updateData.content = content;
    }

    if (dto?.image !== undefined) {
      updateData.image =
        typeof dto.image === 'string' && dto.image.trim()
          ? dto.image.trim()
          : null;
    }

    if (dto?.isPublished !== undefined) {
      if (typeof dto.isPublished !== 'boolean') {
        throw new BadRequestException('isPublished wajib bernilai boolean');
      }
      updateData.isPublished = dto.isPublished;
    }

    if (Object.keys(updateData).length === 0) {
      throw new BadRequestException('Tidak ada data yang diperbarui');
    }

    const data = await this.prisma.catpediaArticle.update({
      where: { id },
      data: updateData,
    });

    return {
      message: 'Artikel Catpedia berhasil diperbarui',
      data,
    };
  }

  async remove(id: number) {
    const existing = await this.prisma.catpediaArticle.findUnique({
      where: { id },
      select: { id: true },
    });
    if (!existing) {
      throw new NotFoundException(`Artikel Catpedia dengan id ${id} tidak ditemukan`);
    }

    await this.prisma.catpediaArticle.delete({ where: { id } });

    return {
      message: 'Artikel Catpedia berhasil dihapus',
      data: { id },
    };
  }
}
