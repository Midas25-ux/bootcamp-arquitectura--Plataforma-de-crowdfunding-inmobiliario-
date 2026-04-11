export class Retorno {
  #id;
  #inversionId;
  #inversorId;
  #proyectoId;
  #montoDistribuido;
  #fecha;

  constructor(id, inversionId, inversorId, proyectoId, montoDistribuido) {
    this.#id = id;
    this.#inversionId = inversionId;
    this.#inversorId = inversorId;
    this.#proyectoId = proyectoId;
    this.#montoDistribuido = montoDistribuido;
    this.#fecha = new Date();
  }

  get id() { return this.#id; }
  get inversionId() { return this.#inversionId; }
  get inversorId() { return this.#inversorId; }
  get proyectoId() { return this.#proyectoId; }
  get montoDistribuido() { return this.#montoDistribuido; }
  get fecha() { return this.#fecha; }

  toJSON() {
    return {
      id: this.#id,
      inversionId: this.#inversionId,
      inversorId: this.#inversorId,
      proyectoId: this.#proyectoId,
      montoDistribuido: this.#montoDistribuido,
      fecha: this.#fecha,
    };
  }
}
