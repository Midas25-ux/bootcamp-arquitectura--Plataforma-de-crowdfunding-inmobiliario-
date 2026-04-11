import { randomUUID } from 'crypto';

export class Inversor {
  #id;
  #nombre;
  #email;
  #estado;

  constructor({ id = randomUUID(), nombre, email }) {
    if (!nombre || nombre.trim().length < 3) throw new Error('El nombre debe tener al menos 3 caracteres');
    if (!email || !email.includes('@')) throw new Error('Email inválido');

    this.#id     = id;
    this.#nombre = nombre.trim();
    this.#email  = email.toLowerCase().trim();
    this.#estado = 'ACTIVO';
  }

  desactivar() {
    this.#estado = 'INACTIVO';
  }

  get id()     { return this.#id; }
  get nombre() { return this.#nombre; }
  get email()  { return this.#email; }
  get estado() { return this.#estado; }

  toJSON() {
    return { id: this.#id, nombre: this.#nombre, email: this.#email, estado: this.#estado };
  }
}
