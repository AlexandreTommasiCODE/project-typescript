export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  category: ProductCategory;
}

export enum ProductCategory {
  Electronics = 'electronics',
  Clothing = 'clothing',
  Books = 'books',
  Food = 'food',
  Other = 'other',
}

export interface ProductFilters {
  category?: ProductCategory;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
}

export class ProductManager {
  private products: Map<string, Product> = new Map();

  addProduct(product: Product): void {
    this.products.set(product.id, product);
  }

  getProduct(id: string): Product | undefined {
    return this.products.get(id);
  }

  filterProducts(filters: ProductFilters): Product[] {
    return Array.from(this.products.values()).filter((product) => {
      if (filters.category && product.category !== filters.category) {
        return false;
      }
      if (filters.minPrice && product.price < filters.minPrice) {
        return false;
      }
      if (filters.maxPrice && product.price > filters.maxPrice) {
        return false;
      }
      if (filters.inStock && product.stock === 0) {
        return false;
      }
      return true;
    });
  }

  updateStock(productId: string, quantity: number): boolean {
    const product = this.products.get(productId);
    if (!product) return false;

    product.stock += quantity;
    return true;
  }
}
