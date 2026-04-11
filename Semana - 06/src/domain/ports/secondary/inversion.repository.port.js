export class InversionRepositoryPort {
  async save(inversion)                    { throw new Error('Implementar save()'); }
  async findById(id)                       { throw new Error('Implementar findById()'); }
  async findActivosByProyecto(proyectoId)  { throw new Error('Implementar findActivosByProyecto()'); }
  async findByProyecto(proyectoId)         { throw new Error('Implementar findByProyecto()'); }
}
