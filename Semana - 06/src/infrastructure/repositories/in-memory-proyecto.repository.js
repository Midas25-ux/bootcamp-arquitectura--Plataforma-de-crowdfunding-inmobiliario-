export class InMemoryProyectoRepository {
  #data = new Map();

  async save(proyecto) {
    this.#data.set(proyecto.id, proyecto);
    return proyecto;
  }

  async findById(id) {
    return this.#data.get(id) ?? null;
  }

  async findAll({ tipo, estado, page = 1, limit = 10 } = {}) {
    let items = Array.from(this.#data.values());
    if (tipo)   items = items.filter(p => p.tipo === tipo);
    if (estado) items = items.filter(p => p.estado === estado);
    const total = items.length;
    const start = (page - 1) * limit;
    return { items: items.slice(start, start + limit), total };
  }

  async delete(id) {
    const existe = this.#data.has(id);
    this.#data.delete(id);
    return existe;
  }
}
