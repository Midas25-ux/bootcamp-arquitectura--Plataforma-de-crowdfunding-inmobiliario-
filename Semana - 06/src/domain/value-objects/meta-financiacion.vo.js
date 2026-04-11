export class MetaFinanciacion {
  #value;

  static MIN = 10_000_000;

  constructor(value) {
    const num = Number(value);
    if (isNaN(num) || num < MetaFinanciacion.MIN) {
      throw new Error(`MetaFinanciacion inválida: ${value}. Mínimo ${MetaFinanciacion.MIN.toLocaleString()}`);
    }
    this.#value = num;
    Object.freeze(this);
  }

  get value() { return this.#value; }

  equals(other) {
    return other instanceof MetaFinanciacion && this.#value === other.value;
  }
}
