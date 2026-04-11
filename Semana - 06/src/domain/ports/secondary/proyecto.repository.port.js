export class ProyectoRepositoryPort {
  async save(proyecto)              { throw new Error('Implementar save()'); }
  async findById(id)                { throw new Error('Implementar findById()'); }
  async findAll(filtros)            { throw new Error('Implementar findAll()'); }
  async delete(id)                  { throw new Error('Implementar delete()'); }
}
