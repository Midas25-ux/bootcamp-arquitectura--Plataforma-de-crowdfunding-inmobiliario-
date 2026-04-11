export class InversionDomainService {
  validarInversion(proyecto, inversiones) {
    if (proyecto.estado !== 'ACTIVO') {
      throw new Error('El proyecto no está activo para recibir inversiones');
    }

    const totalInvertido = inversiones.reduce((sum, inv) => sum + inv.monto, 0);
    if (totalInvertido >= proyecto.metaFinanciacion) {
      throw new Error('El proyecto ya alcanzó su meta de financiación');
    }
  }
}
