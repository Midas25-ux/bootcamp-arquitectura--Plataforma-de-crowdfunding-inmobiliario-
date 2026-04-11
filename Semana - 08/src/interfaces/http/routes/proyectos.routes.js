import { Router } from 'express';
import { authenticate } from '../middlewares/authenticate.js';
import { authorize } from '../middlewares/authorize.js';
import { validate } from '../middlewares/validate.js';
import { crearProyectoSchema, registrarInversionSchema } from '../schemas/proyecto.schemas.js';

/*
  Matriz de roles — Crowdfunding Inmobiliario:
  - INVERSOR  : ver proyectos, registrar y cancelar sus propias inversiones
  - PROMOTOR  : publicar proyectos propios
  - ADMIN     : aprobar proyectos, acceso total
*/
export function proyectosRouter(proyectoSvc, inversionSvc) {
  const r = Router();

  // Listar proyectos — cualquier usuario autenticado
  r.get('/', authenticate, async (req, res, next) => {
    try {
      const { tipo, estado, page = 1, limit = 10 } = req.query;
      const { items, total } = await proyectoSvc.listar({ tipo, estado, page: Number(page), limit: Number(limit) });
      const totalPages = Math.ceil(total / Number(limit));
      res.json({
        success: true,
        data: items.map(p => p.toJSON()),
        meta: { pagination: { page: Number(page), limit: Number(limit), total, totalPages } },
        timestamp: new Date().toISOString(),
      });
    } catch (err) { next(err); }
  });

  // Publicar proyecto — solo PROMOTOR y ADMIN
  r.post('/', authenticate, authorize('PROMOTOR', 'ADMIN'), validate(crearProyectoSchema), async (req, res, next) => {
    try {
      const proyecto = await proyectoSvc.crear({ ...req.body, promotorId: req.user.userId });
      res.status(201).json({ success: true, data: proyecto.toJSON(), timestamp: new Date().toISOString() });
    } catch (err) { next(err); }
  });

  // Obtener proyecto — cualquier usuario autenticado
  r.get('/:id', authenticate, async (req, res, next) => {
    try {
      const proyecto = await proyectoSvc.buscarPorId(req.params.id);
      res.json({ success: true, data: proyecto.toJSON(), timestamp: new Date().toISOString() });
    } catch (err) { next(err); }
  });

  // Aprobar proyecto — solo ADMIN
  r.patch('/:id/aprobar', authenticate, authorize('ADMIN'), async (req, res, next) => {
    try {
      const proyecto = await proyectoSvc.aprobar(req.params.id);
      res.json({ success: true, data: proyecto.toJSON(), timestamp: new Date().toISOString() });
    } catch (err) { next(err); }
  });

  // Listar inversiones — INVERSOR (las suyas), PROMOTOR y ADMIN
  r.get('/:id/inversiones', authenticate, authorize('INVERSOR', 'PROMOTOR', 'ADMIN'), async (req, res, next) => {
    try {
      const inversiones = await inversionSvc.listarPorProyecto(req.params.id);
      res.json({ success: true, data: inversiones.map(i => i.toJSON()), timestamp: new Date().toISOString() });
    } catch (err) { next(err); }
  });

  // Registrar inversión — solo INVERSOR
  r.post('/:id/inversiones', authenticate, authorize('INVERSOR'), validate(registrarInversionSchema), async (req, res, next) => {
    try {
      const inversion = await inversionSvc.registrar({
        inversorId: req.user.userId,
        proyectoId: req.params.id,
        monto: req.body.monto,
      });
      res.status(201).json({ success: true, data: inversion.toJSON(), timestamp: new Date().toISOString() });
    } catch (err) { next(err); }
  });

  // Cancelar inversión — INVERSOR (la suya) o ADMIN
  r.patch('/:id/inversiones/:invId/cancelar', authenticate, authorize('INVERSOR', 'ADMIN'), async (req, res, next) => {
    try {
      const inversion = await inversionSvc.cancelar(req.params.invId);
      res.json({ success: true, data: inversion.toJSON(), timestamp: new Date().toISOString() });
    } catch (err) { next(err); }
  });

  return r;
}
