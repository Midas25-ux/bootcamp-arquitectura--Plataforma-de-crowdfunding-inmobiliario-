export class InversionRepository {
  #data = new Map();

  async save(inversion) {
    this.#data.set(inversion.id, inversion);
    return inversion;
  }

  async findById(id) {
    return this.#data.get(id) || null;
  }

  async findByProyecto(proyectoId) {
    return Array.from(this.#data.values()).filter(i => i.proyectoId === proyectoId);
  }

  async findAll() {
    return Array.from(this.#data.values());
  }

  async delete(id) {
    const existe = this.#data.has(id);
    this.#data.delete(id);
    return existe;
  }
}
