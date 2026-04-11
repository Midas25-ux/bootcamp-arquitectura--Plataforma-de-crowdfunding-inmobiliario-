import { randomUUID } from 'crypto';

const TIPOS_VALIDOS = ['ARRIENDO', 'VENTA', 'PLUSVALIA'];
const META_MINIMA   = 10_000_000;

export class Proyecto {
  #id;
  #promotorId;
  #titulo;
  #descripcion;
  #metaFinanciacion;
  #montoRecaudado;
  #estado;
  #tipo;

  constructor({ id = randomUUID(), promotorId, titulo, descripcion, metaFinanciacion, tipo, montoRecaudado = 0, estado = 'BORRADOR' }) {
    if (!promotorId) throw new Error('promotorId es obligatorio');
    if (!titulo || titulo.trim().length < 5) throw new Error('El título debe tener al menos 5 caracteres');
    if (!descripcion || descripcion.trim().length < 20) throw new Error('La descripción debe tener al menos 20 caracteres');
    if (!metaFinanciacion || Number(metaFinanciacion) < META_MINIMA)
      throw new Error(`La meta mínima de financiación es ${META_MINIMA.toLocaleString()}`);
    if (!TIPOS_VALIDOS.includes(tipo)) throw new Error(`Tipo inválido. Debe ser: ${TIPOS_VALIDOS.join(', ')}`);

    this.#id              = id;
    this.#promotorId      = promotorId;
    this.#titulo          = titulo.trim();
    this.#descripcion     = descripcion.trim();
    this.#metaFinanciacion = Number(metaFinanciacion);
    this.#montoRecaudado  = Number(montoRecaudado);
    this.#estado          = estado;
    this.#tipo            = tipo;
  }

  aprobar() {
    if (this.#estado !== 'BORRADOR') throw new Error('Solo se pueden aprobar proyectos en estado BORRADOR');
    this.#estado = 'ACTIVO';
  }

  recibirAporte(monto) {
    if (this.#estado !== 'ACTIVO') throw new Error('El proyecto no está activo para recibir aportes');
    this.#montoRecaudado += monto;
    if (this.#montoRecaudado >= this.#metaFinanciacion) this.#estado = 'FINANCIADO';
  }

  get id()               { return this.#id; }
  get promotorId()       { return this.#promotorId; }
  get titulo()           { return this.#titulo; }
  get descripcion()      { return this.#descripcion; }
  get metaFinanciacion() { return this.#metaFinanciacion; }
  get montoRecaudado()   { return this.#montoRecaudado; }
  get estado()           { return this.#estado; }
  get tipo()             { return this.#tipo; }

  toJSON() {
    return {
      id: this.#id,
      promotorId: this.#promotorId,
      titulo: this.#titulo,
      descripcion: this.#descripcion,
      metaFinanciacion: this.#metaFinanciacion,
      montoRecaudado: this.#montoRecaudado,
      estado: this.#estado,
      tipo: this.#tipo,
    };
  }
}
