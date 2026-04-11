import { Inversion } from '../domain/entities/inversion.js';
import { Retorno } from '../domain/entities/retorno.js';

export class InversionService {
  #inversionRepository;
  #proyectoRepository;
  #retornoRepository;
  #validator;
  #notificacionService;

  constructor(inversionRepository, proyectoRepository, retornoRepository, validator, notificacionService) {
    this.#inversionRepository = inversionRepository;
    this.#proyectoRepository  = proyectoRepository;
    this.#retornoRepository   = retornoRepository;
    this.#validator           = validator;
    this.#notificacionService = notificacionService;
  }

  async invertir(datos) {
    this.#validator.validate(datos);

    const proyecto = await this.#proyectoRepository.findById(datos.proyectoId);
    if (!proyecto) throw new Error(`Proyecto ${datos.proyectoId} no encontrado`);

    const porcentaje = (datos.monto / proyecto.metaFinanciacion) * 100;
    const inversion  = new Inversion(
      `inv-${Date.now()}`,
      datos.inversorId,
      datos.proyectoId,
      datos.monto,
      porcentaje
    );

    proyecto.recibirAporte(datos.monto);
    await this.#proyectoRepository.save(proyecto);
    await this.#inversionRepository.save(inversion);

    await this.#notificacionService.notificar(
      datos.inversorId,
      `Tu inversión de ${datos.monto.toLocaleString()} en "${proyecto.titulo}" fue registrada. Participación: ${porcentaje.toFixed(2)}%`
    );

    return inversion;
  }

  async distribuirRetornos(proyectoId, montoTotal) {
    const inversiones = await this.#inversionRepository.findAll();
    const inversionesDelProyecto = inversiones.filter(
      inv => inv.proyectoId === proyectoId && inv.estado === 'ACTIVA'
    );

    const retornos = [];
    for (const inversion of inversionesDelProyecto) {
      const montoDistribuido = (inversion.porcentajeParticipacion / 100) * montoTotal;
      const retorno = new Retorno(
        `ret-${Date.now()}-${inversion.id}`,
        inversion.id,
        inversion.inversorId,
        proyectoId,
        montoDistribuido
      );
      await this.#retornoRepository.save(retorno);
      await this.#notificacionService.notificar(
        inversion.inversorId,
        `Recibiste un retorno de ${montoDistribuido.toLocaleString()} del proyecto ${proyectoId}`
      );
      retornos.push(retorno);
    }
    return retornos;
  }

  async listarPorInversor(inversorId) {
    const todas = await this.#inversionRepository.findAll();
    return todas.filter(inv => inv.inversorId === inversorId);
  }
}
