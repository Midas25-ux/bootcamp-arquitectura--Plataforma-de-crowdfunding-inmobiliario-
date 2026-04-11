import { Inversion } from '../domain/entities/inversion.js';
import { ApiError } from '../utils/api-error.js';

const MONTO_MINIMO = 500_000;

export class InversionService {
  #invRepo;
  #projRepo;

  constructor(invRepo, projRepo) {
    this.#invRepo = invRepo;
    this.#projRepo = projRepo;
  }

  async invertir(datos) {
    const { inversorId, proyectoId, monto } = datos;

    if (!inversorId) throw ApiError.badRequest('El ID del inversor es obligatorio');
    if (!proyectoId) throw ApiError.badRequest('El ID del proyecto es obligatorio');
    if (!monto || monto < MONTO_MINIMO)
      throw ApiError.badRequest(`El monto mínimo de inversión es ${MONTO_MINIMO.toLocaleString()}`);

    const proyecto = await this.#projRepo.findById(proyectoId);
    if (!proyecto) throw ApiError.notFound(`Proyecto ${proyectoId} no encontrado`);
    if (proyecto.estado !== 'ACTIVO')
      throw ApiError.conflict('El proyecto no está activo para recibir inversiones');

    const porcentaje = (monto / proyecto.metaFinanciacion) * 100;
    const inversion = new Inversion(
      `inv-${Date.now()}`,
      inversorId,
      proyectoId,
      monto,
      porcentaje
    );

    proyecto.recibirAporte(monto);
    await this.#projRepo.save(proyecto);
    return this.#invRepo.save(inversion);
  }

  async listarPorProyecto(proyectoId) {
    return this.#invRepo.findByProyecto(proyectoId);
  }

  async buscarPorId(id) {
    const inv = await this.#invRepo.findById(id);
    if (!inv) throw ApiError.notFound(`Inversión ${id} no encontrada`);
    return inv;
  }

  async cancelar(id) {
    const inv = await this.buscarPorId(id);
    inv.cancelar();
    return this.#invRepo.save(inv);
  }
}
