import { randomUUID } from 'crypto';

const MONTO_MINIMO = 500_000;

export class Inversion {
  #id;
  #inversorId;
  #proyectoId;
  #monto;
  #porcentajeParticipacion;
  #fecha;
  #estado;

  constructor({ id = randomUUID(), inversorId, proyectoId, monto, metaFinanciacion, _porcentaje, _estado, _fecha }) {
    if (!inversorId) throw new Error('inversorId es obligatorio');
    if (!proyectoId) throw new Error('proyectoId es obligatorio');

    const montoNum = Number(monto);
    // Cuando se reconstruye desde BD, _porcentaje ya viene calculado
    if (_porcentaje === undefined && montoNum < MONTO_MINIMO) {
      throw new Error(`El monto mínimo de inversión es ${MONTO_MINIMO.toLocaleString()}`);
    }

    this.#id                   = id;
    this.#inversorId           = inversorId;
    this.#proyectoId           = proyectoId;
    this.#monto                = montoNum;
    this.#porcentajeParticipacion = _porcentaje ?? (montoNum / metaFinanciacion) * 100;
    this.#fecha                = _fecha ?? new Date();
    this.#estado               = _estado ?? 'ACTIVA';
  }

  cancelar() {
    if (this.#estado !== 'ACTIVA') throw new Error('Solo se pueden cancelar inversiones activas');
    this.#estado = 'CANCELADA';
  }

  get id()                     { return this.#id; }
  get inversorId()              { return this.#inversorId; }
  get proyectoId()              { return this.#proyectoId; }
  get monto()                   { return this.#monto; }
  get porcentajeParticipacion() { return this.#porcentajeParticipacion; }
  get fecha()                   { return this.#fecha; }
  get estado()                  { return this.#estado; }

  toJSON() {
    return {
      id: this.#id,
      inversorId: this.#inversorId,
      proyectoId: this.#proyectoId,
      monto: this.#monto,
      porcentajeParticipacion: this.#porcentajeParticipacion,
      fecha: this.#fecha,
      estado: this.#estado,
    };
  }
}
