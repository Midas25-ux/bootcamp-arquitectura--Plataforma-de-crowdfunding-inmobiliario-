import { Router } from 'express';

export function proyectoRoutes(controller) {
  const router = Router();

  router.get('/',                    controller.listar);
  router.get('/:id',                 controller.obtener);
  router.post('/',                   controller.crear);
  router.patch('/:id',               controller.actualizar);
  router.patch('/:id/aprobar',       controller.aprobar);
  router.delete('/:id',              controller.eliminar);
  router.get('/:id/retorno-estimado', controller.estimarRetorno);

  return router;
}
