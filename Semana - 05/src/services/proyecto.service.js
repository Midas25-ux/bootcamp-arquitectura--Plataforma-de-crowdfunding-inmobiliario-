import { ProyectoFactory } from '../patterns/factory-proyecto.js';
import { eventBus } from '../patterns/observer-eventos.js';
import { ApiError } from '../utils/api-error.js';

const TIPOS_VALIDOS = ['ARRIENDO', 'VENTA', 'PLUSVALIA'];
const META_MINIMA = 10_000_000;

export class ProyectoService {
  #repo;

  constructor(repo) {
    this.#repo = repo;
  }

  async crear(datos) {
    const { titulo, descripcion, metaFinanciacion, tipo } = datos;

    if (!titulo || titulo.trim().length < 5)
      throw ApiError.badRequest('El título debe tener al menos 5 caracteres');
    if (!descripcion || descripcion.trim().length < 20)
      throw ApiError.badRequest('La descripción debe tener al menos 20 caracteres');
    if (!metaFinanciacion || metaFinanciacion < META_MINIMA)
      throw ApiError.badRequest(`La meta mínima de financiación es ${META_MINIMA.toLocaleString()}`);
    if (!TIPOS_VALIDOS.includes(tipo))
      throw ApiError.badRequest(`Tipo inválido. Debe ser: ${TIPOS_VALIDOS.join(', ')}`);

    // Factory: la creación del objeto está centralizada
    const proyecto = ProyectoFactory.crear(datos);
    return this.#repo.save(proyecto);
  }

  async listar(filtros) {
    return this.#repo.findAll(filtros);
  }

  async buscarPorId(id) {
    const proyecto = await this.#repo.findById(id);
    if (!proyecto) throw ApiError.notFound(`Proyecto ${id} no encontrado`);
    return proyecto;
  }

  async aprobar(id) {
    const proyecto = await this.buscarPorId(id);
    proyecto.aprobar();
    await this.#repo.save(proyecto);

    // Observer: notifica a todos los suscriptores del evento
    eventBus.emit('proyecto.aprobado', { proyecto });
    return proyecto;
  }

  async actualizar(id, datos) {
    const proyecto = await this.buscarPorId(id);
    if (proyecto.estado !== 'BORRADOR')
      throw ApiError.conflict('Solo se pueden editar proyectos en estado BORRADOR');

    const { Proyecto } = await import('../domain/entities/proyecto.js');
    const actualizado = new Proyecto(
      proyecto.id,
      proyecto.promotorId,
      datos.titulo ?? proyecto.titulo,
      datos.descripcion ?? proyecto.descripcion,
      datos.metaFinanciacion ?? proyecto.metaFinanciacion,
      datos.tipo ?? proyecto.tipo
    );
    return this.#repo.save(actualizado);
  }

  async eliminar(id) {
    const proyecto = await this.buscarPorId(id);
    if (proyecto.estado !== 'BORRADOR')
      throw ApiError.conflict('Solo se pueden eliminar proyectos en estado BORRADOR');
    return this.#repo.delete(id);
  }
}
