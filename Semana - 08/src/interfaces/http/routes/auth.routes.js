import { Router } from 'express';
import { validate } from '../middlewares/validate.js';
import { registerSchema, loginSchema } from '../schemas/auth.schemas.js';

export function authRouter(registerUC, loginUC) {
  const r = Router();

  r.post('/register', validate(registerSchema), async (req, res, next) => {
    try {
      const user = await registerUC.execute(req.body);
      res.status(201).json({ success: true, data: user, timestamp: new Date().toISOString() });
    } catch (err) { next(err); }
  });

  r.post('/login', validate(loginSchema), async (req, res, next) => {
    try {
      const result = await loginUC.execute(req.body);
      res.json({ success: true, data: result, timestamp: new Date().toISOString() });
    } catch (err) { next(err); }
  });

  return r;
}
