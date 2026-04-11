import { Router } from 'express';

export function inversionRoutes(controller) {
  const router = Router({ mergeParams: true });

  router.get('/',                    controller.listarPorProyecto);
  router.post('/',                   controller.invertir);
  router.get('/:invId',              controller.obtener);
  router.patch('/:invId/cancelar',   controller.cancelar);

  return router;
}
