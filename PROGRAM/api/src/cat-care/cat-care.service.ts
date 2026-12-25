import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { toSlug } from '../common/utils/slug';
import type { Prisma } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import type { CreateCatCareDto } from './dto/create-cat-care.dto';
import type { UpdateCatCareDto } from './dto/update-cat-care.dto';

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

  async create(dto: CreateCatCareDto) {
    const title = typeof dto?.title === 'string' ? dto.title.trim() : '';
    if (!title) {
      throw new BadRequestException('Judul panduan Cat Care wajib diisi');
    }

    const topic = typeof dto?.topic === 'string' ? dto.topic.trim() : '';
    if (!topic) {
      throw new BadRequestException('Topik panduan wajib diisi');
    }

    const summary = typeof dto?.summary === 'string' ? dto.summary.trim() : '';
    if (!summary) {
      throw new BadRequestException('Ringkasan panduan wajib diisi');
    }

    const content = typeof dto?.content === 'string' ? dto.content.trim() : '';
    if (!content) {
      throw new BadRequestException('Isi konten panduan wajib diisi');
    }

    const rawSlug =
      typeof dto?.slug === 'string' && dto.slug.trim() ? dto.slug : title;
    const slug = toSlug(rawSlug);
    if (!slug) {
      throw new BadRequestException('Slug panduan tidak valid');
    }

    const duplicate = await this.prisma.catCareTip.findUnique({
      where: { slug },
      select: { id: true },
    });
    if (duplicate) {
      throw new ConflictException('Slug panduan Cat Care sudah digunakan');
    }

    const data = await this.prisma.catCareTip.create({
      data: {
        title,
        slug,
        topic,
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
      message: 'Panduan Cat Care berhasil ditambahkan',
      data,
    };
  }

  async update(id: number, dto: UpdateCatCareDto) {
    const existing = await this.prisma.catCareTip.findUnique({
      where: { id },
    });
    if (!existing) {
      throw new NotFoundException(`Panduan Cat Care dengan id ${id} tidak ditemukan`);
    }

    const updateData: Prisma.CatCareTipUpdateInput = {};

    if (dto?.title !== undefined) {
      const title = typeof dto.title === 'string' ? dto.title.trim() : '';
      if (!title) {
        throw new BadRequestException('Judul panduan Cat Care tidak boleh kosong');
      }
      updateData.title = title;
    }

    if (dto?.slug !== undefined) {
      const slug = typeof dto.slug === 'string' ? toSlug(dto.slug) : '';
      if (!slug) {
        throw new BadRequestException('Slug panduan tidak valid');
      }
      const duplicate = await this.prisma.catCareTip.findFirst({
        where: { id: { not: id }, slug },
        select: { id: true },
      });
      if (duplicate) {
        throw new ConflictException('Slug panduan Cat Care sudah digunakan');
      }
      updateData.slug = slug;
    }

    if (dto?.topic !== undefined) {
      const topic = typeof dto.topic === 'string' ? dto.topic.trim() : '';
      if (!topic) {
        throw new BadRequestException('Topik panduan tidak boleh kosong');
      }
      updateData.topic = topic;
    }

    if (dto?.summary !== undefined) {
      const summary = typeof dto.summary === 'string' ? dto.summary.trim() : '';
      if (!summary) {
        throw new BadRequestException('Ringkasan panduan tidak boleh kosong');
      }
      updateData.summary = summary;
    }

    if (dto?.content !== undefined) {
      const content = typeof dto.content === 'string' ? dto.content.trim() : '';
      if (!content) {
        throw new BadRequestException('Isi konten panduan tidak boleh kosong');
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

    const data = await this.prisma.catCareTip.update({
      where: { id },
      data: updateData,
    });

    return {
      message: 'Panduan Cat Care berhasil diperbarui',
      data,
    };
  }

  async remove(id: number) {
    const existing = await this.prisma.catCareTip.findUnique({
      where: { id },
      select: { id: true },
    });
    if (!existing) {
      throw new NotFoundException(`Panduan Cat Care dengan id ${id} tidak ditemukan`);
    }

    await this.prisma.catCareTip.delete({ where: { id } });

    return {
      message: 'Panduan Cat Care berhasil dihapus',
      data: { id },
    };
  }
}
