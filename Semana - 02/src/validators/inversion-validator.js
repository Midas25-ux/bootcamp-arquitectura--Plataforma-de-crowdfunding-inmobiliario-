export class InversionValidator {
  static MONTO_MINIMO = 500_000;

  validate(datos) {
    const { inversorId, proyectoId, monto } = datos;

    if (!inversorId) {
      throw new Error('El ID del inversor es obligatorio');
    }

    if (!proyectoId) {
      throw new Error('El ID del proyecto es obligatorio');
    }

    if (!monto || monto < InversionValidator.MONTO_MINIMO) {
      throw new Error(`El monto mínimo de inversión es ${InversionValidator.MONTO_MINIMO.toLocaleString()}`);
    }
  }
}
