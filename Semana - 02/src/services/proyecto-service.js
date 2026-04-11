import { Proyecto } from '../domain/entities/proyecto.js';

export class ProyectoService {
  #repository;
  #validator;
  #notificacionService;

  constructor(repository, validator, notificacionService) {
    this.#repository = repository;
    this.#validator = validator;
    this.#notificacionService = notificacionService;
  }

  async publicar(datos) {
    this.#validator.validate(datos);

    const id = `proj-${Date.now()}`;
    const proyecto = new Proyecto(
      id,
      datos.titulo,
      datos.descripcion,
      datos.metaFinanciacion,
      datos.tipo
    );

    await this.#repository.save(proyecto);

    await this.#notificacionService.notificar(
      datos.promotorId,
      `Tu proyecto "${datos.titulo}" fue publicado y está en revisión.`
    );

    return proyecto;
  }

  async aprobar(proyectoId, adminId) {
    const proyecto = await this.#repository.findById(proyectoId);
    if (!proyecto) throw new Error(`Proyecto ${proyectoId} no encontrado`);

    proyecto.aprobar();
    await this.#repository.save(proyecto);

    await this.#notificacionService.notificar(
      adminId,
      `Proyecto "${proyecto.titulo}" aprobado exitosamente.`
    );

    return proyecto;
  }

  async listar() {
    return this.#repository.findAll();
  }

  async buscarPorId(id) {
    const proyecto = await this.#repository.findById(id);
    if (!proyecto) throw new Error(`Proyecto ${id} no encontrado`);
    return proyecto;
  }
}
