export class AprobarProyectoUseCase {
  #proyectoRepository;
  #notificationPort;

  constructor({ proyectoRepository, notificationPort }) {
    this.#proyectoRepository = proyectoRepository;
    this.#notificationPort   = notificationPort;
  }

  async execute(proyectoId) {
    const proyecto = await this.#proyectoRepository.findById(proyectoId);
    if (!proyecto) throw new Error(`Proyecto ${proyectoId} no encontrado`);

    proyecto.aprobar();
    await this.#proyectoRepository.save(proyecto);
    await this.#notificationPort.proyectoAprobado(proyecto);
    return proyecto;
  }
}
