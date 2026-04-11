export class NotificationPort {
  async proyectoPublicado(proyecto)    { throw new Error('Implementar proyectoPublicado()'); }
  async proyectoAprobado(proyecto)     { throw new Error('Implementar proyectoAprobado()'); }
  async inversionRegistrada(inversion) { throw new Error('Implementar inversionRegistrada()'); }
  async inversionCancelada(inversion)  { throw new Error('Implementar inversionCancelada()'); }
}
