import type { User } from '../types/domain';
import { TEST_CREDENTIALS, DEMO_PRODUCER, DEMO_CONSUMER } from '../mocks/users';

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

export const authService = {
  async login(email: string, password: string): Promise<{ user: User; token: string }> {
    await delay(800);
    const cred = TEST_CREDENTIALS.find(
      (c) => c.email === email && c.password === password
    );
    if (!cred) throw new Error('Correo o contraseña incorrectos');
    return { user: cred.user, token: `mock-token-${cred.user.id}-${Date.now()}` };
  },

  async register(data: {
    name: string;
    email: string;
    password: string;
    phone: string;
    role: 'producer' | 'consumer';
  }): Promise<{ user: User; token: string }> {
    await delay(1000);
    const user: User = {
      id: `new-${Date.now()}`,
      name: data.name,
      email: data.email,
      phone: data.phone,
      role: data.role,
      createdAt: new Date().toISOString(),
    };
    return { user, token: `mock-token-${user.id}` };
  },

  async getDemoProducer(): Promise<{ user: User; token: string }> {
    await delay(300);
    return { user: DEMO_PRODUCER, token: 'demo-producer-token' };
  },

  async getDemoConsumer(): Promise<{ user: User; token: string }> {
    await delay(300);
    return { user: DEMO_CONSUMER, token: 'demo-consumer-token' };
  },
};
