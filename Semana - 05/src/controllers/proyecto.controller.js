import { ok, created, noContent, paginated } from '../utils/http-response.js';

export class ProyectoController {
  #service;
  #facade;

  constructor(service, facade) {
    this.#service = service;
    this.#facade = facade;
  }

  listar = async (req, res, next) => {
    try {
      const { tipo, estado, page = 1, limit = 10 } = req.query;
      const { items, total } = await this.#service.listar({
        tipo, estado, page: Number(page), limit: Number(limit),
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

  // Facade: estima retorno sin necesidad de invertir
  estimarRetorno = async (req, res, next) => {
    try {
      const monto = Number(req.query.monto);
      if (!monto) throw new Error('El parámetro monto es obligatorio');
      const estimacion = await this.#facade.estimarRetorno(req.params.id, monto);
      ok(res, estimacion);
    } catch (err) { next(err); }
  };
}
