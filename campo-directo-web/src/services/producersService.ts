import type { Producer } from '../types/domain';
import { MOCK_PRODUCERS } from '../mocks/producers';

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

export const producersService = {
  async getAll(): Promise<Producer[]> {
    await delay(600);
    return MOCK_PRODUCERS.filter((p) => p.isActive);
  },

  async getById(id: string): Promise<Producer | undefined> {
    await delay(400);
    return MOCK_PRODUCERS.find((p) => p.id === id);
  },

  async search(query: string): Promise<Producer[]> {
    await delay(400);
    const q = query.toLowerCase();
    return MOCK_PRODUCERS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.farmName.toLowerCase().includes(q) ||
        p.location.municipio.toLowerCase().includes(q) ||
        p.location.vereda.toLowerCase().includes(q)
    );
  },

  async getByMunicipio(municipio: string): Promise<Producer[]> {
    await delay(300);
    return MOCK_PRODUCERS.filter((p) =>
      p.location.municipio.toLowerCase().includes(municipio.toLowerCase())
    );
  },
};
