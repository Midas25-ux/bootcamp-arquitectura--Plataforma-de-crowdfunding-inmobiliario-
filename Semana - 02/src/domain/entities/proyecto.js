export class Proyecto {
  #id;
  #titulo;
  #descripcion;
  #metaFinanciacion;
  #montoRecaudado;
  #estado;
  #tipo;

  constructor(id, titulo, descripcion, metaFinanciacion, tipo) {
    this.#id = id;
    this.#titulo = titulo;
    this.#descripcion = descripcion;
    this.#metaFinanciacion = metaFinanciacion;
    this.#montoRecaudado = 0;
    this.#estado = 'BORRADOR';
    this.#tipo = tipo; // 'ARRIENDO' | 'VENTA' | 'PLUSVALIA'
  }

  get id() { return this.#id; }
  get titulo() { return this.#titulo; }
  get descripcion() { return this.#descripcion; }
  get metaFinanciacion() { return this.#metaFinanciacion; }
  get montoRecaudado() { return this.#montoRecaudado; }
  get estado() { return this.#estado; }
  get tipo() { return this.#tipo; }

  aprobar() {
    if (this.#estado !== 'BORRADOR') {
      throw new Error('Solo se pueden aprobar proyectos en estado BORRADOR');
    }
    this.#estado = 'ACTIVO';
  }

  recibirAporte(monto) {
    if (this.#estado !== 'ACTIVO') {
      throw new Error('El proyecto no está activo para recibir aportes');
    }
    this.#montoRecaudado += monto;
    if (this.#montoRecaudado >= this.#metaFinanciacion) {
      this.#estado = 'FINANCIADO';
    }
  }

  porcentajeFinanciado() {
    return (this.#montoRecaudado / this.#metaFinanciacion) * 100;
  }

  toJSON() {
    return {
      id: this.#id,
      titulo: this.#titulo,
      descripcion: this.#descripcion,
      metaFinanciacion: this.#metaFinanciacion,
      montoRecaudado: this.#montoRecaudado,
      estado: this.#estado,
      tipo: this.#tipo,
    };
  }
}
