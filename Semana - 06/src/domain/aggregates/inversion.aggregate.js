import { randomUUID } from 'crypto';
import { MontoInversion } from '../value-objects/monto-inversion.vo.js';

export class Inversion {
  #id;
  #inversorId;
  #proyectoId;
  #monto;
  #porcentajeParticipacion;
  #fecha;
  #estado;
  #events = [];

  constructor({ id = randomUUID(), inversorId, proyectoId, monto, metaFinanciacion }) {
    if (!inversorId) throw new Error('inversorId es obligatorio');
    if (!proyectoId) throw new Error('proyectoId es obligatorio');

    const montoVO = monto instanceof MontoInversion ? monto : new MontoInversion(monto);

    this.#id                    = id;
    this.#inversorId            = inversorId;
    this.#proyectoId            = proyectoId;
    this.#monto                 = montoVO;
    this.#porcentajeParticipacion = montoVO.porcentajeSobre(metaFinanciacion);
    this.#fecha                 = new Date();
    this.#estado                = 'ACTIVA';

    this.#events.push({
      type: 'InversionRegistrada',
      aggregateId: this.#id,
      inversorId,
      proyectoId,
      monto: montoVO.value,
    });
  }

  cancelar() {
    if (this.#estado !== 'ACTIVA') throw new Error('Solo se pueden cancelar inversiones activas');
    this.#estado = 'CANCELADA';
    this.#events.push({ type: 'InversionCancelada', aggregateId: this.#id });
  }

  pullEvents() {
    const events = [...this.#events];
    this.#events = [];
    return events;
  }

  get id()                      { return this.#id; }
  get inversorId()               { return this.#inversorId; }
  get proyectoId()               { return this.#proyectoId; }
  get monto()                    { return this.#monto.value; }
  get porcentajeParticipacion()  { return this.#porcentajeParticipacion; }
  get fecha()                    { return this.#fecha; }
  get estado()                   { return this.#estado; }

  toJSON() {
    return {
      id: this.#id,
      inversorId: this.#inversorId,
      proyectoId: this.#proyectoId,
      monto: this.#monto.value,
      porcentajeParticipacion: this.#porcentajeParticipacion,
      fecha: this.#fecha,
      estado: this.#estado,
    };
  }
}
