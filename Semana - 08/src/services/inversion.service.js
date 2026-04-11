import { Inversion } from '../domain/inversion.aggregate.js';

export class InversionService {
  #invRepo;
  #projRepo;

  constructor(invRepo, projRepo) {
    this.#invRepo  = invRepo;
    this.#projRepo = projRepo;
  }

  async registrar({ inversorId, proyectoId, monto }) {
    const proyecto = await this.#projRepo.findById(proyectoId);
    if (!proyecto) throw Object.assign(new Error(`Proyecto ${proyectoId} no encontrado`), { statusCode: 404 });
    if (proyecto.estado !== 'ACTIVO')
      throw Object.assign(new Error('El proyecto no está activo para recibir inversiones'), { statusCode: 409 });

    const inversion = new Inversion({ inversorId, proyectoId, monto, metaFinanciacion: proyecto.metaFinanciacion });
    proyecto.recibirAporte(inversion.monto);
    await this.#projRepo.save(proyecto);
    return this.#invRepo.save(inversion);
  }

  async listarPorProyecto(proyectoId) {
    return this.#invRepo.findByProyecto(proyectoId);
  }

  async cancelar(id) {
    const inv = await this.#invRepo.findById(id);
    if (!inv) throw Object.assign(new Error(`Inversión ${id} no encontrada`), { statusCode: 404 });
    inv.cancelar();
    return this.#invRepo.save(inv);
  }
}
