import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { type AuthenticatedRequest, AuthGuard } from '../auth/guards/auth.guard';
import { CartService } from './cart.service';
import type { AddToCartDto } from './dto/add-to-cart.dto';

@Controller('cart')
@UseGuards(AuthGuard)
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Get()
  getCart(@Req() req: AuthenticatedRequest) {
    return this.cartService.getCart(req.user!.sub);
  }

  @Post()
  addItem(@Req() req: AuthenticatedRequest, @Body() body: AddToCartDto) {
    return this.cartService.addItem(req.user!.sub, body);
  }
}
