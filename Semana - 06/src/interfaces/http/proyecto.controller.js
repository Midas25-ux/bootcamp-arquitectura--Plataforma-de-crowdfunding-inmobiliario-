export class ProyectoController {
  #publicarUC;
  #aprobarUC;
  #consultarUC;

  constructor({ publicarUC, aprobarUC, consultarUC }) {
    this.#publicarUC  = publicarUC;
    this.#aprobarUC   = aprobarUC;
    this.#consultarUC = consultarUC;
  }

  listar = async (req, res, next) => {
    try {
      const { tipo, estado, page = 1, limit = 10 } = req.query;
      const { items, total } = await this.#consultarUC.execute({
        tipo, estado, page: Number(page), limit: Number(limit),
      });
      const totalPages = Math.ceil(total / Number(limit));
      res.json({
        success: true,
        data: items.map(p => p.toJSON()),
        meta: { pagination: { page: Number(page), limit: Number(limit), total, totalPages } },
        timestamp: new Date().toISOString(),
      });
    } catch (err) { next(err); }
  };

  obtener = async (req, res, next) => {
    try {
      const proyecto = await this.#consultarUC.execute({ id: req.params.id });
      res.json({ success: true, data: proyecto.toJSON(), timestamp: new Date().toISOString() });
    } catch (err) { next(err); }
  };

  publicar = async (req, res, next) => {
    try {
      const proyecto = await this.#publicarUC.execute(req.body);
      res.status(201).json({ success: true, data: proyecto.toJSON(), timestamp: new Date().toISOString() });
    } catch (err) { next(err); }
  };

  aprobar = async (req, res, next) => {
    try {
      const proyecto = await this.#aprobarUC.execute(req.params.id);
      res.json({ success: true, data: proyecto.toJSON(), timestamp: new Date().toISOString() });
    } catch (err) { next(err); }
  };
}
