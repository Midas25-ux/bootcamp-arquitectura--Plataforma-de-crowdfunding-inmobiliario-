import { logger } from './singleton-logger.js';

export class RepositorioConLog {
  #repo;
  #nombre;

  constructor(repo, nombre) {
    this.#repo = repo;
    this.#nombre = nombre;
  }

  async save(entity) {
    const result = await this.#repo.save(entity);
    logger.info(`[${this.#nombre}] save — id: ${entity.id}`);
    return result;
  }

  async findById(id) {
    const result = await this.#repo.findById(id);
    logger.info(`[${this.#nombre}] findById — id: ${id} — ${result ? 'encontrado' : 'no encontrado'}`);
    return result;
  }

  async findAll(filtros) {
    const result = await this.#repo.findAll(filtros);
    return result;
  }

  async findByProyecto(proyectoId) {
    return this.#repo.findByProyecto(proyectoId);
  }

  async delete(id) {
    const result = await this.#repo.delete(id);
    logger.info(`[${this.#nombre}] delete — id: ${id}`);
    return result;
  }
}
