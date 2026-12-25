import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import type { Prisma } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import type { CreateMyCatDto, UpdateMyCatDto } from './dto/my-cat.dto';

function trimOrNull(val: unknown): string | null {
  return typeof val === 'string' && val.trim() ? val.trim() : null;
}

@Injectable()
export class MyCatService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(userId?: string) {
    const where: Prisma.MyCatWhereInput = {};
    if (userId !== undefined && userId.trim() !== '') {
      const parsedUserId = Number(userId);
      if (!Number.isInteger(parsedUserId) || parsedUserId <= 0) {
        throw new BadRequestException('userId wajib berupa angka positif');
      }
      where.userId = parsedUserId;
    }

    const data = await this.prisma.myCat.findMany({
      where,
      orderBy: { id: 'asc' },
      include: {
        user: {
          select: { id: true, name: true },
        },
      },
    });

    return {
      message: 'Daftar profil kucing berhasil diambil',
      totalCats: data.length,
      data,
    };
  }

  async findOne(id: number) {
    const data = await this.prisma.myCat.findUnique({
      where: { id },
      include: {
        user: {
          select: { id: true, name: true },
        },
      },
    });

    if (!data) {
      throw new NotFoundException(`Profil kucing dengan id ${id} tidak ditemukan`);
    }

    return {
      message: 'Detail profil kucing berhasil diambil',
      data,
    };
  }

  async create(dto: CreateMyCatDto) {
    const userId = Number(dto?.userId);
    if (!Number.isInteger(userId) || userId <= 0) {
      throw new BadRequestException('userId wajib diisi dengan angka yang valid');
    }

    const name = typeof dto?.name === 'string' ? dto.name.trim() : '';
    if (!name) {
      throw new BadRequestException('Nama kucing wajib diisi');
    }

    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { id: true },
    });
    if (!user) {
      throw new NotFoundException(`User dengan id ${userId} tidak ditemukan`);
    }

    let ageMonths: number | null = null;
    if (dto?.ageMonths !== undefined && dto.ageMonths !== null) {
      const parsedAge = Number(dto.ageMonths);
      if (!Number.isInteger(parsedAge) || parsedAge < 0) {
        throw new BadRequestException('Umur bulan wajib bilangan bulat minimal 0');
      }
      ageMonths = parsedAge;
    }

    let weightKg: number | null = null;
    if (dto?.weightKg !== undefined && dto.weightKg !== null) {
      const parsedWeight = Number(dto.weightKg);
      if (!Number.isFinite(parsedWeight) || parsedWeight <= 0) {
        throw new BadRequestException('Berat badan (kg) wajib lebih dari 0');
      }
      weightKg = parsedWeight;
    }

    const data = await this.prisma.myCat.create({
      data: {
        userId,
        name,
        breed: trimOrNull(dto?.breed),
        gender: trimOrNull(dto?.gender),
        ageMonths,
        weightKg,
        notes: trimOrNull(dto?.notes),
        image: trimOrNull(dto?.image),
      },
    });

    return {
      message: 'Profil kucing berhasil ditambahkan',
      data,
    };
  }

  async update(id: number, dto: UpdateMyCatDto) {
    const existing = await this.prisma.myCat.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException(`Profil kucing dengan id ${id} tidak ditemukan`);
    }

    const updateData: Prisma.MyCatUpdateInput = {};

    if (dto?.name !== undefined) {
      const name = typeof dto.name === 'string' ? dto.name.trim() : '';
      if (!name) {
        throw new BadRequestException('Nama kucing tidak boleh kosong');
      }
      updateData.name = name;
    }

    if (dto?.breed !== undefined) updateData.breed = trimOrNull(dto.breed);
    if (dto?.gender !== undefined) updateData.gender = trimOrNull(dto.gender);
    if (dto?.notes !== undefined) updateData.notes = trimOrNull(dto.notes);
    if (dto?.image !== undefined) updateData.image = trimOrNull(dto.image);

    if (dto?.ageMonths !== undefined) {
      if (dto.ageMonths === null) {
        updateData.ageMonths = null;
      } else {
        const parsedAge = Number(dto.ageMonths);
        if (!Number.isInteger(parsedAge) || parsedAge < 0) {
          throw new BadRequestException('Umur bulan wajib bilangan bulat minimal 0');
        }
        updateData.ageMonths = parsedAge;
      }
    }

    if (dto?.weightKg !== undefined) {
      if (dto.weightKg === null) {
        updateData.weightKg = null;
      } else {
        const parsedWeight = Number(dto.weightKg);
        if (!Number.isFinite(parsedWeight) || parsedWeight <= 0) {
          throw new BadRequestException('Berat badan (kg) wajib lebih dari 0');
        }
        updateData.weightKg = parsedWeight;
      }
    }

    if (Object.keys(updateData).length === 0) {
      throw new BadRequestException('Tidak ada data yang diperbarui');
    }

    const data = await this.prisma.myCat.update({
      where: { id },
      data: updateData,
    });

    return {
      message: 'Profil kucing berhasil diperbarui',
      data,
    };
  }

  async remove(id: number) {
    const existing = await this.prisma.myCat.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException(`Profil kucing dengan id ${id} tidak ditemukan`);
    }

    await this.prisma.myCat.delete({ where: { id } });

    return {
      message: 'Profil kucing berhasil dihapus',
      data: { id },
    };
  }
}
