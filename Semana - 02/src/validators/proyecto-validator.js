export class ProyectoValidator {
  static TIPOS_VALIDOS = ['ARRIENDO', 'VENTA', 'PLUSVALIA'];
  static META_MINIMA = 10_000_000;

  validate(datos) {
    const { titulo, descripcion, metaFinanciacion, tipo } = datos;

    if (!titulo || titulo.trim().length < 5) {
      throw new Error('El título debe tener al menos 5 caracteres');
    }

    if (!descripcion || descripcion.trim().length < 20) {
      throw new Error('La descripción debe tener al menos 20 caracteres');
    }

    if (!metaFinanciacion || metaFinanciacion < ProyectoValidator.META_MINIMA) {
      throw new Error(`La meta mínima de financiación es ${ProyectoValidator.META_MINIMA.toLocaleString()}`);
    }

    if (!ProyectoValidator.TIPOS_VALIDOS.includes(tipo)) {
      throw new Error(`Tipo inválido. Debe ser: ${ProyectoValidator.TIPOS_VALIDOS.join(', ')}`);
    }
  }
}
