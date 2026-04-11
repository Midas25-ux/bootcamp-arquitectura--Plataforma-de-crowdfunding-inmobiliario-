export class MontoInversion {
  #value;

  static MIN = 500_000;

  constructor(value) {
    const num = Number(value);
    if (isNaN(num) || num < MontoInversion.MIN) {
      throw new Error(`MontoInversion inválido: ${value}. Mínimo ${MontoInversion.MIN.toLocaleString()}`);
    }
    this.#value = num;
    Object.freeze(this);
  }

  porcentajeSobre(meta) {
    return (this.#value / meta) * 100;
  }

  get value() { return this.#value; }

  equals(other) {
    return other instanceof MontoInversion && this.#value === other.value;
  }
}
