import { Proyecto } from '../domain/proyecto.entity.js';

export class ProyectoService {
  #repo;

  constructor(repo) {
    this.#repo = repo;
  }

  async crear(datos) {
    const proyecto = new Proyecto(datos);
    return this.#repo.save(proyecto);
  }

  async listar(filtros) {
    return this.#repo.findAll(filtros);
  }

  async buscarPorId(id) {
    const proyecto = await this.#repo.findById(id);
    if (!proyecto) throw Object.assign(new Error(`Proyecto ${id} no encontrado`), { statusCode: 404 });
    return proyecto;
  }

  async aprobar(id) {
    const proyecto = await this.buscarPorId(id);
    proyecto.aprobar();
    return this.#repo.save(proyecto);
  }
}
