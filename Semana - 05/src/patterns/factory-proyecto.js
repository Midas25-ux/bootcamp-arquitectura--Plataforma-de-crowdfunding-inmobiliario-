import { Proyecto } from '../domain/entities/proyecto.js';
import { Inversion } from '../domain/entities/inversion.js';

export class ProyectoFactory {
  static crear({ promotorId, titulo, descripcion, metaFinanciacion, tipo }) {
    return new Proyecto(
      `proj-${Date.now()}`,
      promotorId,
      titulo,
      descripcion,
      metaFinanciacion,
      tipo
    );
  }
}

export class InversionFactory {
  static crear({ inversorId, proyectoId, monto, metaFinanciacion }) {
    const porcentaje = (monto / metaFinanciacion) * 100;
    return new Inversion(
      `inv-${Date.now()}`,
      inversorId,
      proyectoId,
      monto,
      porcentaje
    );
  }
}
