import { DurableObject } from 'cloudflare:workers';

export class Counter extends DurableObject {
  async increment(): Promise<number> {
    return this.ctx.storage.transaction(async (storage) => {
      const count = ((await storage.get<number>('count')) ?? 0) + 1;
      await storage.put('count', count);
      return count;
    });
  }
  async current(): Promise<number> {
    return (await this.ctx.storage.get<number>('count')) ?? 0;
  }
}
