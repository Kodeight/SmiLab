import type { Request, Response, NextFunction } from 'express';
import type { Express } from 'express';
import { createApp } from '../server.js';

let appPromise: Promise<Express> | null = null;

export default async function handler(req: Request, res: Response, next: NextFunction) {
  try {
    if (!appPromise) {
      appPromise = createApp();
    }
    const app = await appPromise;
    return app(req, res, next);
  } catch (err: any) {
    console.error('Vercel function init error:', err?.message || err);
    if (!res.headersSent) {
      res.status(500).json({
        error: 'Server initialization failed. Please try again shortly.',
      });
    }
  }
}