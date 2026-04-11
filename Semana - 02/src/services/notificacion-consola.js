import { NotificacionService } from '../domain/interfaces/notificacion.js';

export class NotificacionConsola extends NotificacionService {
  async notificar(destinatario, mensaje) {
    console.log(`[NOTIFICACION] Para: ${destinatario} | ${mensaje}`);
  }
}
