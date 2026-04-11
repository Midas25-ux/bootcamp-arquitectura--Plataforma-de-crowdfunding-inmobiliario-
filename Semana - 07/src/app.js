import express from 'express';
import { ProyectoRepository } from './repositories/proyecto.repository.js';
import { InversionRepository } from './repositories/inversion.repository.js';
import { ProyectoService } from './services/proyecto.service.js';
import { InversionService } from './services/inversion.service.js';
import { proyectosRouter } from './routes/proyectos.js';

export const createApp = () => {
  const app = express();
  app.use(express.json({ limit: '100kb' }));

  app.get('/health', (_req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  app.get('/ready', async (_req, res) => {
    try {
      const { getPool } = await import('./db/pool.js');
      const pool = getPool();
      if (pool) {
        await pool.query('SELECT 1');
        res.json({ status: 'ready' });
      } else {
        res.status(503).json({ status: 'sin base de datos configurada' });
      }
    } catch {
      res.status(503).json({ status: 'base de datos no disponible' });
    }
  });

  const proyectoRepo  = new ProyectoRepository();
  const inversionRepo = new InversionRepository();
  const proyectoSvc   = new ProyectoService(proyectoRepo);
  const inversionSvc  = new InversionService(inversionRepo, proyectoRepo);

  app.use('/api/v1/proyectos', proyectosRouter(proyectoSvc, inversionSvc));

  app.use((err, req, res, next) => {
    const status = err.statusCode ?? 500;
    res.status(status).json({
      success: false,
      error: { message: err.message, statusCode: status },
      timestamp: new Date().toISOString(),
    });
  });

  return app;
};
