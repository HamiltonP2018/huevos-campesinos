import type { User } from '../types/domain';

export const DEMO_PRODUCER: User = {
  id: 'u1',
  name: 'Hamilton Efraín Pipicano',
  email: 'hamilton@granjajardín.co',
  phone: '+57 312 456 7890',
  role: 'producer',
  avatar: 'https://images.unsplash.com/photo-1595152772835-219674b2a8a6?w=200&q=80',
  createdAt: '2022-03-15T08:00:00Z',
};

export const DEMO_CONSUMER: User = {
  id: 'cu_demo',
  name: 'Carlos Pérez',
  email: 'carlos.perez@email.com',
  phone: '+57 310 111 2222',
  role: 'consumer',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
  createdAt: '2024-01-10T08:00:00Z',
};

export const TEST_CREDENTIALS = [
  { email: 'productor@demo.co', password: 'demo123', user: DEMO_PRODUCER },
  { email: 'consumidor@demo.co', password: 'demo123', user: DEMO_CONSUMER },
];
