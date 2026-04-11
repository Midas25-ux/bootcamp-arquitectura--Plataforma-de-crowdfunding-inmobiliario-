import { ok, created, noContent, paginated } from '../utils/http-response.js';

export class ProyectoController {
  #service;

  constructor(service) {
    this.#service = service;
  }

  listar = async (req, res, next) => {
    try {
      const { tipo, estado, page = 1, limit = 10 } = req.query;
      const { items, total } = await this.#service.listar({
        tipo,
        estado,
        page: Number(page),
        limit: Number(limit),
      });
      paginated(res, items.map(p => p.toJSON()), Number(page), Number(limit), total);
    } catch (err) { next(err); }
  };

  obtener = async (req, res, next) => {
    try {
      const proyecto = await this.#service.buscarPorId(req.params.id);
      ok(res, proyecto.toJSON());
    } catch (err) { next(err); }
  };

  crear = async (req, res, next) => {
    try {
      const proyecto = await this.#service.crear(req.body);
      created(res, proyecto.toJSON());
    } catch (err) { next(err); }
  };

  actualizar = async (req, res, next) => {
    try {
      const proyecto = await this.#service.actualizar(req.params.id, req.body);
      ok(res, proyecto.toJSON());
    } catch (err) { next(err); }
  };

  aprobar = async (req, res, next) => {
    try {
      const proyecto = await this.#service.aprobar(req.params.id);
      ok(res, proyecto.toJSON());
    } catch (err) { next(err); }
  };

  eliminar = async (req, res, next) => {
    try {
      await this.#service.eliminar(req.params.id);
      noContent(res);
    } catch (err) { next(err); }
  };
}
