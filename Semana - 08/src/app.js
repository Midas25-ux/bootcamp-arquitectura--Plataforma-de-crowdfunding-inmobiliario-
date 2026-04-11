import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import { config } from './config.js';
import { authLimiter, apiLimiter } from './infrastructure/security/rate-limiter.js';
import { PasswordService } from './infrastructure/security/password.service.js';
import { TokenService } from './infrastructure/security/token.service.js';
import { UserRepository } from './infrastructure/repositories/user.repository.js';
import { ProyectoRepository } from './repositories/proyecto.repository.js';
import { InversionRepository } from './repositories/inversion.repository.js';
import { ProyectoService } from './services/proyecto.service.js';
import { InversionService } from './services/inversion.service.js';
import { RegisterUserUseCase } from './application/use-cases/register-user.use-case.js';
import { LoginUserUseCase } from './application/use-cases/login-user.use-case.js';
import { authRouter } from './interfaces/http/routes/auth.routes.js';
import { proyectosRouter } from './interfaces/http/routes/proyectos.routes.js';

const allowedOrigins = config.allowedOrigins.split(',');

export const createApp = () => {
  const app = express();

  app.use(helmet());

  app.use(cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error(`Origen no permitido: ${origin}`));
      }
    },
    credentials: true,
  }));

  app.use(express.json({ limit: '100kb' }));

  app.get('/health', (_req, res) => res.json({ status: 'ok', timestamp: new Date().toISOString() }));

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

  // Dependencias
  const passwordSvc   = new PasswordService();
  const tokenSvc      = new TokenService();
  const userRepo      = new UserRepository();
  const proyectoRepo  = new ProyectoRepository();
  const inversionRepo = new InversionRepository();
  const proyectoSvc   = new ProyectoService(proyectoRepo);
  const inversionSvc  = new InversionService(inversionRepo, proyectoRepo);
  const registerUC    = new RegisterUserUseCase({ userRepository: userRepo, passwordService: passwordSvc });
  const loginUC       = new LoginUserUseCase({ userRepository: userRepo, passwordService: passwordSvc, tokenService: tokenSvc });

  app.use('/auth', authLimiter, authRouter(registerUC, loginUC));
  app.use('/api/v1/proyectos', apiLimiter, proyectosRouter(proyectoSvc, inversionSvc));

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
