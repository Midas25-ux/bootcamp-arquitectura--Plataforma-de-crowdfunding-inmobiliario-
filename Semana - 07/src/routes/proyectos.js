import { Router } from 'express';

export function proyectosRouter(proyectoSvc, inversionSvc) {
  const r = Router();

  r.get('/', async (req, res, next) => {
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

  r.post('/', async (req, res, next) => {
    try {
      const proyecto = await proyectoSvc.crear(req.body);
      res.status(201).json({ success: true, data: proyecto.toJSON(), timestamp: new Date().toISOString() });
    } catch (err) { next(err); }
  });

  r.get('/:id', async (req, res, next) => {
    try {
      const proyecto = await proyectoSvc.buscarPorId(req.params.id);
      res.json({ success: true, data: proyecto.toJSON(), timestamp: new Date().toISOString() });
    } catch (err) { next(err); }
  });

  r.patch('/:id/aprobar', async (req, res, next) => {
    try {
      const proyecto = await proyectoSvc.aprobar(req.params.id);
      res.json({ success: true, data: proyecto.toJSON(), timestamp: new Date().toISOString() });
    } catch (err) { next(err); }
  });

  r.get('/:id/inversiones', async (req, res, next) => {
    try {
      const inversiones = await inversionSvc.listarPorProyecto(req.params.id);
      res.json({ success: true, data: inversiones.map(i => i.toJSON()), timestamp: new Date().toISOString() });
    } catch (err) { next(err); }
  });

  r.post('/:id/inversiones', async (req, res, next) => {
    try {
      const inversion = await inversionSvc.registrar({ ...req.body, proyectoId: req.params.id });
      res.status(201).json({ success: true, data: inversion.toJSON(), timestamp: new Date().toISOString() });
    } catch (err) { next(err); }
  });

  r.patch('/:id/inversiones/:invId/cancelar', async (req, res, next) => {
    try {
      const inversion = await inversionSvc.cancelar(req.params.invId);
      res.json({ success: true, data: inversion.toJSON(), timestamp: new Date().toISOString() });
    } catch (err) { next(err); }
  });

  return r;
}
