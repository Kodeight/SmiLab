import type { Request, Response } from 'express';
import type { Express } from 'express';
import { createApp } from '../server';

let appPromise: Promise<Express> | null = null;

export default async function handler(req: Request, res: Response) {
  if (!appPromise) {
    appPromise = createApp();
  }
  const app = await appPromise;
  return app(req, res);
}