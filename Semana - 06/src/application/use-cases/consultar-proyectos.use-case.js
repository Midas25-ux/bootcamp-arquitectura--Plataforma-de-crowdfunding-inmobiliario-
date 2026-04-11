export class ConsultarProyectosUseCase {
  #proyectoRepository;

  constructor({ proyectoRepository }) {
    this.#proyectoRepository = proyectoRepository;
  }

  async execute(filtros = {}) {
    return this.#proyectoRepository.findAll(filtros);
  }
}
