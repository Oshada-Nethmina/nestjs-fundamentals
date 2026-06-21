import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { ProductService } from './product.service';
import type { IProduct } from './product.service';

@Controller('product')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Get('all-products')
  allProducts() {
    return this.productService.getAllProducts();
  }

  @Get('by-id/:id')
  productById(@Param('id') productId: number) {
    return this.productService.getById(productId);
  }

  @Post('create-product')
  createProduct(@Body() newproductdata: IProduct) {
    console.log(newproductdata);
    const newProductId = this.productService.createProduct(newproductdata);
    return `new product ${newProductId}`;
  }

  @Put('update-product/:id')
  updateProduct(
    @Param('id') productId: number,
    @Body() updateproductdata: IProduct,
  ) {
    return this.productService.updateProduct(productId, updateproductdata);
  }

  @Delete('delete-product/:id')
  deleteProduct(@Param('id') productId: number) {
    return this.productService.deleteProduct(productId);
  }
}
