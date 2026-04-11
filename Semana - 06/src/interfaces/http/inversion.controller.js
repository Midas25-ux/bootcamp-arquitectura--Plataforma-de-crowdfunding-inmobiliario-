export class InversionController {
  #registrarUC;
  #inversionRepository;

  constructor({ registrarUC, inversionRepository }) {
    this.#registrarUC        = registrarUC;
    this.#inversionRepository = inversionRepository;
  }

  listarPorProyecto = async (req, res, next) => {
    try {
      const inversiones = await this.#inversionRepository.findByProyecto(req.params.id);
      res.json({ success: true, data: inversiones.map(i => i.toJSON()), timestamp: new Date().toISOString() });
    } catch (err) { next(err); }
  };

  registrar = async (req, res, next) => {
    try {
      const inversion = await this.#registrarUC.execute({
        ...req.body,
        proyectoId: req.params.id,
      });
      res.status(201).json({ success: true, data: inversion.toJSON(), timestamp: new Date().toISOString() });
    } catch (err) { next(err); }
  };

  cancelar = async (req, res, next) => {
    try {
      const inversion = await this.#inversionRepository.findById(req.params.invId);
      if (!inversion) return res.status(404).json({ success: false, error: { message: 'Inversión no encontrada', statusCode: 404 } });
      inversion.cancelar();
      await this.#inversionRepository.save(inversion);
      res.json({ success: true, data: inversion.toJSON(), timestamp: new Date().toISOString() });
    } catch (err) { next(err); }
  };
}
