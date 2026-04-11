export class ConsoleNotificationAdapter {
  async proyectoPublicado(proyecto) {
    console.log(`[NOTIF] Proyecto publicado: "${proyecto.titulo}" (${proyecto.id})`);
  }

  async proyectoAprobado(proyecto) {
    console.log(`[NOTIF] Proyecto aprobado: "${proyecto.titulo}" — ya acepta inversiones`);
  }

  async inversionRegistrada(inversion) {
    console.log(`[NOTIF] Inversión registrada: ${inversion.monto.toLocaleString()} en proyecto ${inversion.proyectoId}`);
  }

  async inversionCancelada(inversion) {
    console.log(`[NOTIF] Inversión cancelada: ${inversion.id}`);
  }
}
