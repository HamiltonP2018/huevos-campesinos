import { create } from 'zustand';
import type { FilterState, Product } from '../types/domain';

interface SearchState {
  query: string;
  filters: FilterState;
  results: Product[];
  isLoading: boolean;
  userLocation: { lat: number; lng: number } | null;
  setQuery: (query: string) => void;
  setFilters: (filters: Partial<FilterState>) => void;
  resetFilters: () => void;
  setResults: (results: Product[]) => void;
  setLoading: (loading: boolean) => void;
  setUserLocation: (location: { lat: number; lng: number } | null) => void;
}

const DEFAULT_FILTERS: FilterState = {
  productType: [],
  presentation: [],
  priceRange: [0, 50000],
  maxDistance: 100,
  availability: 'any',
  minRating: 0,
  municipio: '',
  isOrganic: false,
};

export const useSearchStore = create<SearchState>((set) => ({
  query: '',
  filters: DEFAULT_FILTERS,
  results: [],
  isLoading: false,
  userLocation: { lat: 2.4448, lng: -76.6147 }, // Popayán default
  setQuery: (query) => set({ query }),
  setFilters: (filters) =>
    set((state) => ({ filters: { ...state.filters, ...filters } })),
  resetFilters: () => set({ filters: DEFAULT_FILTERS }),
  setResults: (results) => set({ results }),
  setLoading: (isLoading) => set({ isLoading }),
  setUserLocation: (userLocation) => set({ userLocation }),
}));
