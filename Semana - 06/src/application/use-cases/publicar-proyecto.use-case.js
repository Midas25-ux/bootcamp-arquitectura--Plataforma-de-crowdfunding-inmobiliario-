import { Proyecto } from '../../domain/entities/proyecto.entity.js';

export class PublicarProyectoUseCase {
  #proyectoRepository;
  #notificationPort;

  constructor({ proyectoRepository, notificationPort }) {
    this.#proyectoRepository = proyectoRepository;
    this.#notificationPort   = notificationPort;
  }

  async execute(datos) {
    const proyecto = new Proyecto(datos);
    await this.#proyectoRepository.save(proyecto);
    await this.#notificationPort.proyectoPublicado(proyecto);
    return proyecto;
  }
}
