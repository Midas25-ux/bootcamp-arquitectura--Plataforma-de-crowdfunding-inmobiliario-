export class InMemoryInversionRepository {
  #data = new Map();

  async save(inversion) {
    this.#data.set(inversion.id, inversion);
    return inversion;
  }

  async findById(id) {
    return this.#data.get(id) ?? null;
  }

  async findByProyecto(proyectoId) {
    return Array.from(this.#data.values()).filter(i => i.proyectoId === proyectoId);
  }

  async findActivosByProyecto(proyectoId) {
    return Array.from(this.#data.values()).filter(
      i => i.proyectoId === proyectoId && i.estado === 'ACTIVA'
    );
  }
}
