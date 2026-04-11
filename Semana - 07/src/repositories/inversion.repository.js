import { getPool } from '../db/pool.js';
import { Inversion } from '../domain/inversion.aggregate.js';

export class InversionRepository {
  #memory = new Map();
  #useDb;

  constructor() {
    this.#useDb = !!getPool();
  }

  async save(inversion) {
    if (this.#useDb) {
      const pool = getPool();
      await pool.query(
        `INSERT INTO inversiones (id, inversor_id, proyecto_id, monto, porcentaje_participacion, estado, fecha)
         VALUES ($1,$2,$3,$4,$5,$6,$7)
         ON CONFLICT (id) DO UPDATE SET estado = EXCLUDED.estado`,
        [inversion.id, inversion.inversorId, inversion.proyectoId,
         inversion.monto, inversion.porcentajeParticipacion, inversion.estado, inversion.fecha]
      );
      return inversion;
    }
    this.#memory.set(inversion.id, inversion);
    return inversion;
  }

  async findById(id) {
    if (this.#useDb) {
      const pool = getPool();
      const { rows } = await pool.query('SELECT * FROM inversiones WHERE id = $1', [id]);
      if (!rows[0]) return null;
      return this.#fromRow(rows[0]);
    }
    return this.#memory.get(id) ?? null;
  }

  async findByProyecto(proyectoId) {
    if (this.#useDb) {
      const pool = getPool();
      const { rows } = await pool.query('SELECT * FROM inversiones WHERE proyecto_id = $1', [proyectoId]);
      return rows.map(r => this.#fromRow(r));
    }
    return Array.from(this.#memory.values()).filter(i => i.proyectoId === proyectoId);
  }

  async findActivosByProyecto(proyectoId) {
    if (this.#useDb) {
      const pool = getPool();
      const { rows } = await pool.query(
        "SELECT * FROM inversiones WHERE proyecto_id = $1 AND estado = 'ACTIVA'",
        [proyectoId]
      );
      return rows.map(r => this.#fromRow(r));
    }
    return Array.from(this.#memory.values()).filter(
      i => i.proyectoId === proyectoId && i.estado === 'ACTIVA'
    );
  }

  #fromRow(row) {
    return new Inversion({
      id: row.id,
      inversorId: row.inversor_id,
      proyectoId: row.proyecto_id,
      monto: Number(row.monto),
      metaFinanciacion: null,
      _porcentaje: Number(row.porcentaje_participacion),
      _estado: row.estado,
      _fecha: row.fecha,
    });
  }
}
