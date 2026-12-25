import {
  BadRequestException,
  ConflictException,
  Injectable,
} from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';
import type { RegisterDto } from './dto/register.dto';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const BCRYPT_SALT_ROUNDS = 10;

@Injectable()
export class AuthService {
  constructor(private readonly prisma: PrismaService) {}

  async register(dto: RegisterDto) {
    const name = typeof dto?.name === 'string' ? dto.name.trim() : '';
    if (!name) {
      throw new BadRequestException('Nama wajib diisi');
    }

    const email =
      typeof dto?.email === 'string' ? dto.email.trim().toLowerCase() : '';
    if (!EMAIL_REGEX.test(email)) {
      throw new BadRequestException('Format email tidak valid');
    }

    const password = typeof dto?.password === 'string' ? dto.password : '';
    if (password.length < 6) {
      throw new BadRequestException('Password minimal 6 karakter');
    }

    const existingUser = await this.prisma.user.findUnique({
      where: { email },
      select: { id: true },
    });
    if (existingUser) {
      throw new ConflictException('Email sudah terdaftar');
    }

    const hashedPassword = await bcrypt.hash(password, BCRYPT_SALT_ROUNDS);

    const user = await this.prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        phone:
          typeof dto?.phone === 'string' && dto.phone.trim()
            ? dto.phone.trim()
            : null,
        address:
          typeof dto?.address === 'string' && dto.address.trim()
            ? dto.address.trim()
            : null,
        role: 'USER',
      },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        address: true,
        role: true,
        createdAt: true,
      },
    });

    return {
      message: 'Registrasi berhasil',
      data: user,
    };
  }
}
