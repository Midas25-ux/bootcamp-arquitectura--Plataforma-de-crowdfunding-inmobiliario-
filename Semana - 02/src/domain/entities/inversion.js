export class Inversion {
  #id;
  #inversorId;
  #proyectoId;
  #monto;
  #porcentajeParticipacion;
  #fecha;
  #estado;

  constructor(id, inversorId, proyectoId, monto, porcentajeParticipacion) {
    this.#id = id;
    this.#inversorId = inversorId;
    this.#proyectoId = proyectoId;
    this.#monto = monto;
    this.#porcentajeParticipacion = porcentajeParticipacion;
    this.#fecha = new Date();
    this.#estado = 'ACTIVA';
  }

  get id() { return this.#id; }
  get inversorId() { return this.#inversorId; }
  get proyectoId() { return this.#proyectoId; }
  get monto() { return this.#monto; }
  get porcentajeParticipacion() { return this.#porcentajeParticipacion; }
  get fecha() { return this.#fecha; }
  get estado() { return this.#estado; }

  cancelar() {
    if (this.#estado !== 'ACTIVA') {
      throw new Error('Solo se pueden cancelar inversiones activas');
    }
    this.#estado = 'CANCELADA';
  }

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
