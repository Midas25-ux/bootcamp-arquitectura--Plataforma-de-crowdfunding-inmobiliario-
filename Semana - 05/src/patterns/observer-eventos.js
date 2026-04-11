import { logger } from './singleton-logger.js';

class EventBus {
  #handlers = new Map();

  on(evento, handler) {
    if (!this.#handlers.has(evento)) this.#handlers.set(evento, []);
    this.#handlers.get(evento).push(handler);
  }

  emit(evento, datos) {
    const handlers = this.#handlers.get(evento) || [];
    for (const handler of handlers) {
      handler(datos);
    }
  }
}

export const eventBus = new EventBus();

// Observer: auditoría de eventos
eventBus.on('proyecto.aprobado', ({ proyecto }) => {
  logger.info(`Proyecto aprobado — id: ${proyecto.id}, título: "${proyecto.titulo}"`);
});

eventBus.on('inversion.registrada', ({ inversion }) => {
  logger.info(`Inversión registrada — id: ${inversion.id}, monto: ${inversion.monto.toLocaleString()}, inversor: ${inversion.inversorId}`);
});

eventBus.on('inversion.cancelada', ({ inversion }) => {
  logger.info(`Inversión cancelada — id: ${inversion.id}`);
});

eventBus.on('proyecto.financiado', ({ proyecto }) => {
  logger.info(`Proyecto financiado — id: ${proyecto.id}, recaudado: ${proyecto.montoRecaudado.toLocaleString()}`);
});
