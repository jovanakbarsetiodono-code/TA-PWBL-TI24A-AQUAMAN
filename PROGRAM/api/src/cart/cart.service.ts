import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import type { AddToCartDto } from './dto/add-to-cart.dto';
import type { UpdateCartItemDto } from './dto/update-cart-item.dto';

@Injectable()
export class CartService {
  constructor(private readonly prisma: PrismaService) {}

  async getCart(userId: number) {
    const items = await this.prisma.cartItem.findMany({
      where: { userId },
      orderBy: { id: 'asc' },
      include: {
        product: {
          select: {
            id: true,
            name: true,
            slug: true,
            price: true,
            stock: true,
            image: true,
            isActive: true,
            category: {
              select: {
                id: true,
                name: true,
                slug: true,
              },
            },
          },
        },
      },
    });

    const data = items.map((item) => ({
      id: item.id,
      productId: item.productId,
      quantity: item.quantity,
      subtotal: item.product.price * item.quantity,
      product: item.product,
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
    }));

    const totalItems = data.reduce((sum, item) => sum + item.quantity, 0);
    const totalAmount = data.reduce((sum, item) => sum + item.subtotal, 0);

    return {
      message: 'Keranjang belanja berhasil diambil',
      totalItems,
      totalAmount,
      data,
    };
  }

  async addItem(userId: number, dto: AddToCartDto) {
    const productId =
      typeof dto?.productId === 'string'
        ? dto.productId.trim().toUpperCase()
        : '';
    if (!productId) {
      throw new BadRequestException('productId wajib diisi');
    }

    const quantity = dto?.quantity !== undefined ? Number(dto.quantity) : 1;
    if (!Number.isInteger(quantity) || quantity <= 0) {
      throw new BadRequestException('quantity wajib bilangan bulat minimal 1');
    }

    const product = await this.prisma.product.findUnique({
      where: { id: productId },
      select: { id: true, name: true, price: true, stock: true, isActive: true },
    });

    if (!product || !product.isActive) {
      throw new NotFoundException(`Produk ${productId} tidak ditemukan atau nonaktif`);
    }

    const existing = await this.prisma.cartItem.findUnique({
      where: {
        userId_productId: { userId, productId },
      },
    });

    const newQuantity = existing ? existing.quantity + quantity : quantity;
    if (newQuantity > product.stock) {
      throw new BadRequestException(
        `Stok produk ${product.name} tidak mencukupi (tersisa ${product.stock})`,
      );
    }

    const saved = existing
      ? await this.prisma.cartItem.update({
          where: { id: existing.id },
          data: { quantity: newQuantity },
          include: {
            product: {
              select: {
                id: true,
                name: true,
                price: true,
                stock: true,
                image: true,
              },
            },
          },
        })
      : await this.prisma.cartItem.create({
          data: { userId, productId, quantity: newQuantity },
          include: {
            product: {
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
      message: 'Produk berhasil ditambahkan ke keranjang',
      data: {
        id: saved.id,
        productId: saved.productId,
        quantity: saved.quantity,
        subtotal: saved.product.price * saved.quantity,
        product: saved.product,
      },
    };
  }

  async updateItemQuantity(
    userId: number,
    rawProductId: string,
    dto: UpdateCartItemDto,
  ) {
    const productId = rawProductId.trim().toUpperCase();
    const quantity = Number(dto?.quantity);

    if (!Number.isInteger(quantity) || quantity < 0) {
      throw new BadRequestException('quantity wajib bilangan bulat minimal 0');
    }

    const existing = await this.prisma.cartItem.findUnique({
      where: {
        userId_productId: { userId, productId },
      },
      include: {
        product: {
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

    if (!existing) {
      throw new NotFoundException(`Produk ${productId} tidak ada di keranjang`);
    }

    if (quantity === 0) {
      await this.prisma.cartItem.delete({ where: { id: existing.id } });
      return {
        message: 'Produk dihapus dari keranjang',
        data: { productId, quantity: 0 },
      };
    }

    if (quantity > existing.product.stock) {
      throw new BadRequestException(
        `Stok produk ${existing.product.name} tidak mencukupi (tersisa ${existing.product.stock})`,
      );
    }

    const updated = await this.prisma.cartItem.update({
      where: { id: existing.id },
      data: { quantity },
      include: {
        product: {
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
      message: 'Jumlah produk di keranjang berhasil diperbarui',
      data: {
        id: updated.id,
        productId: updated.productId,
        quantity: updated.quantity,
        subtotal: updated.product.price * updated.quantity,
        product: updated.product,
      },
    };
  }

  async removeItem(userId: number, rawProductId: string) {
    const productId = rawProductId.trim().toUpperCase();
    const existing = await this.prisma.cartItem.findUnique({
      where: {
        userId_productId: { userId, productId },
      },
      select: { id: true },
    });

    if (!existing) {
      throw new NotFoundException(`Produk ${productId} tidak ada di keranjang`);
    }

    await this.prisma.cartItem.delete({ where: { id: existing.id } });

    return {
      message: 'Produk berhasil dihapus dari keranjang',
      data: { productId },
    };
  }

  async clearCart(userId: number) {
    const result = await this.prisma.cartItem.deleteMany({
      where: { userId },
    });

    return {
      message: 'Keranjang belanja berhasil dikosongkan',
      deletedCount: result.count,
    };
  }
}
