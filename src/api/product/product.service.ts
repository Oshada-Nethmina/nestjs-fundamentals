import { Injectable, NotFoundException } from '@nestjs/common';

export interface IProduct {
  id: number;
  name: string;
  price: number;
  description: string;
  image: string;
  rating: number;
}

@Injectable()
export class ProductService {
  private products: IProduct[] = [];

  getAllProducts() {
    return this.products;
  }

  getById(id: number) {
    let product: null | IProduct = null;
    for (const productElement of this.products) {
      if (productElement.id === +id) {
        product = productElement;
        break;
      }
    }
    if (product) return product;
    else throw new NotFoundException(`Product ${id} not found.`);
  }

  createProduct(product: IProduct) {
    this.products.push({ ...product, id: this.products.length + 1 });
    return this.products.length;
  }

  updateProduct(id: number, updateproduct: IProduct) {
    const productIndex = this.products.findIndex(
      (product) => product.id === +id,
    );
    if (productIndex > -1) {
      this.products.splice(productIndex, 1, {
        ...this.products[productIndex],
        ...updateproduct,
      });
      return `product ${productIndex} updated`;
    } else throw new NotFoundException(`Product ${id} not found.`);
  }

  deleteProduct(id: number) {
    const productIndex = this.products.findIndex(
      (product) => product.id === +id,
    );
    if (productIndex > -1) {
      this.products.splice(productIndex, 1);
      return `product ${id} deleted`;
    } else throw new NotFoundException(`Product ${id} not found.`);
  }
}
