import { calcularRetorno } from './strategy-retorno.js';

export class CrowdfundingFacade {
  #proyectoService;
  #inversionService;

  constructor(proyectoService, inversionService) {
    this.#proyectoService = proyectoService;
    this.#inversionService = inversionService;
  }

  // Publica y aprueba un proyecto en un solo paso (uso interno/admin)
  async publicarYAprobar(datos) {
    const proyecto = await this.#proyectoService.crear(datos);
    await this.#proyectoService.aprobar(proyecto.id);
    return proyecto;
  }

  // Devuelve el retorno estimado de una inversión según el tipo del proyecto
  async estimarRetorno(proyectoId, monto) {
    const proyecto = await this.#proyectoService.buscarPorId(proyectoId);
    const porcentaje = (monto / proyecto.metaFinanciacion) * 100;
    const retorno = calcularRetorno(proyecto.tipo, monto, porcentaje);
    return {
      proyectoId,
      tipo: proyecto.tipo,
      montoInvertido: monto,
      porcentajeParticipacion: porcentaje,
      retornoEstimado: retorno,
    };
  }
}
