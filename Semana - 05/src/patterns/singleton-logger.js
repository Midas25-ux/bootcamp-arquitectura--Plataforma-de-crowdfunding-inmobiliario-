class Logger {
  #logs = [];

  info(mensaje) {
    const entry = { nivel: 'INFO', mensaje, fecha: new Date().toISOString() };
    this.#logs.push(entry);
    console.log(`[INFO]  ${entry.fecha} — ${mensaje}`);
  }

  error(mensaje) {
    const entry = { nivel: 'ERROR', mensaje, fecha: new Date().toISOString() };
    this.#logs.push(entry);
    console.error(`[ERROR] ${entry.fecha} — ${mensaje}`);
  }

  getLogs() {
    return [...this.#logs];
  }
}

// Una sola instancia para toda la aplicación
export const logger = new Logger();
