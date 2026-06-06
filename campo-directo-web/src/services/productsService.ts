import type { Product, FilterState } from '../types/domain';
import { MOCK_PRODUCTS } from '../mocks/products';
import { MOCK_PRODUCERS } from '../mocks/producers';

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

export const productsService = {
  async getAll(filters?: Partial<FilterState>): Promise<Product[]> {
    await delay(600);
    let products = MOCK_PRODUCTS.map((p) => ({
      ...p,
      producer: MOCK_PRODUCERS.find((pr) => pr.id === p.producerId),
    }));

    if (!filters) return products;

    if (filters.productType?.length) {
      products = products.filter((p) => filters.productType!.includes(p.type));
    }
    if (filters.presentation?.length) {
      products = products.filter((p) =>
        filters.presentation!.includes(p.presentation)
      );
    }
    if (filters.priceRange) {
      products = products.filter(
        (p) =>
          p.price >= filters.priceRange![0] && p.price <= filters.priceRange![1]
      );
    }
    if (filters.availability === 'today') {
      products = products.filter((p) => p.availability === 'today');
    }
    if (filters.minRating && filters.minRating > 0) {
      products = products.filter((p) => p.rating >= filters.minRating!);
    }
    if (filters.isOrganic) {
      products = products.filter((p) => p.isOrganic);
    }
    if (filters.municipio) {
      products = products.filter((p) =>
        p.producer?.location.municipio
          .toLowerCase()
          .includes(filters.municipio!.toLowerCase())
      );
    }
    return products;
  },

  async getById(id: string): Promise<Product | undefined> {
    await delay(400);
    const product = MOCK_PRODUCTS.find((p) => p.id === id);
    if (!product) return undefined;
    return {
      ...product,
      producer: MOCK_PRODUCERS.find((pr) => pr.id === product.producerId),
    };
  },

  async getFeatured(): Promise<Product[]> {
    await delay(500);
    return MOCK_PRODUCTS.filter((p) => p.isFeatured).map((p) => ({
      ...p,
      producer: MOCK_PRODUCERS.find((pr) => pr.id === p.producerId),
    }));
  },

  async getByProducer(producerId: string): Promise<Product[]> {
    await delay(300);
    return MOCK_PRODUCTS.filter((p) => p.producerId === producerId);
  },

  async search(query: string): Promise<Product[]> {
    await delay(400);
    const q = query.toLowerCase();
    return MOCK_PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.type.includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
    ).map((p) => ({
      ...p,
      producer: MOCK_PRODUCERS.find((pr) => pr.id === p.producerId),
    }));
  },

  async updateAvailability(
    productId: string,
    availability: Product['availability']
  ): Promise<void> {
    await delay(500);
    const product = MOCK_PRODUCTS.find((p) => p.id === productId);
    if (product) {
      product.availability = availability;
    }
  },
};
