import { ok, created } from '../utils/http-response.js';

export class InversionController {
  #service;

  constructor(service) {
    this.#service = service;
  }

  listarPorProyecto = async (req, res, next) => {
    try {
      const inversiones = await this.#service.listarPorProyecto(req.params.id);
      ok(res, inversiones.map(i => i.toJSON()));
    } catch (err) { next(err); }
  };

  obtener = async (req, res, next) => {
    try {
      const inv = await this.#service.buscarPorId(req.params.invId);
      ok(res, inv.toJSON());
    } catch (err) { next(err); }
  };

  invertir = async (req, res, next) => {
    try {
      const inv = await this.#service.invertir({
        ...req.body,
        proyectoId: req.params.id,
      });
      created(res, inv.toJSON());
    } catch (err) { next(err); }
  };

  cancelar = async (req, res, next) => {
    try {
      const inv = await this.#service.cancelar(req.params.invId);
      ok(res, inv.toJSON());
    } catch (err) { next(err); }
  };
}
