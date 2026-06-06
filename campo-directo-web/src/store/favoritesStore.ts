import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface FavoritesState {
  productIds: string[];
  producerIds: string[];
  toggleProduct: (id: string) => void;
  toggleProducer: (id: string) => void;
  isProductFavorite: (id: string) => boolean;
  isProducerFavorite: (id: string) => boolean;
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      productIds: [],
      producerIds: [],
      toggleProduct: (id) =>
        set((state) => ({
          productIds: state.productIds.includes(id)
            ? state.productIds.filter((i) => i !== id)
            : [...state.productIds, id],
        })),
      toggleProducer: (id) =>
        set((state) => ({
          producerIds: state.producerIds.includes(id)
            ? state.producerIds.filter((i) => i !== id)
            : [...state.producerIds, id],
        })),
      isProductFavorite: (id) => get().productIds.includes(id),
      isProducerFavorite: (id) => get().producerIds.includes(id),
    }),
    { name: 'campo-directo-favorites' }
  )
);
