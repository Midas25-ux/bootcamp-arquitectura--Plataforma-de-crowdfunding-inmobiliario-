import { Inversion } from '../../domain/aggregates/inversion.aggregate.js';

export class RegistrarInversionUseCase {
  #proyectoRepository;
  #inversionRepository;
  #notificationPort;
  #domainService;

  constructor({ proyectoRepository, inversionRepository, notificationPort, domainService }) {
    this.#proyectoRepository  = proyectoRepository;
    this.#inversionRepository = inversionRepository;
    this.#notificationPort    = notificationPort;
    this.#domainService       = domainService;
  }

  async execute({ inversorId, proyectoId, monto }) {
    const proyecto = await this.#proyectoRepository.findById(proyectoId);
    if (!proyecto) throw new Error(`Proyecto ${proyectoId} no encontrado`);

    const inversionesActivas = await this.#inversionRepository.findActivosByProyecto(proyectoId);
    this.#domainService.validarInversion(proyecto, inversionesActivas);

    const inversion = new Inversion({
      inversorId,
      proyectoId,
      monto,
      metaFinanciacion: proyecto.metaFinanciacion,
    });

    proyecto.recibirAporte(inversion.monto);
    await this.#proyectoRepository.save(proyecto);
    await this.#inversionRepository.save(inversion);
    await this.#notificationPort.inversionRegistrada(inversion);

    return inversion;
  }
}
