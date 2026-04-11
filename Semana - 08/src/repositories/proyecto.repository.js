import { getPool } from '../db/pool.js';
import { Proyecto } from '../domain/proyecto.entity.js';

export class ProyectoRepository {
  #memory = new Map();
  #useDb;

  constructor() {
    this.#useDb = !!getPool();
  }

  async save(proyecto) {
    if (this.#useDb) {
      const pool = getPool();
      await pool.query(
        `INSERT INTO proyectos (id, promotor_id, titulo, descripcion, meta_financiacion, monto_recaudado, estado, tipo)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
         ON CONFLICT (id) DO UPDATE SET
           monto_recaudado = EXCLUDED.monto_recaudado,
           estado = EXCLUDED.estado,
           updated_at = NOW()`,
        [proyecto.id, proyecto.promotorId, proyecto.titulo, proyecto.descripcion,
         proyecto.metaFinanciacion, proyecto.montoRecaudado, proyecto.estado, proyecto.tipo]
      );
      return proyecto;
    }
    this.#memory.set(proyecto.id, proyecto);
    return proyecto;
  }

  async findById(id) {
    if (this.#useDb) {
      const pool = getPool();
      const { rows } = await pool.query('SELECT * FROM proyectos WHERE id = $1', [id]);
      if (!rows[0]) return null;
      return this.#fromRow(rows[0]);
    }
    return this.#memory.get(id) ?? null;
  }

  async findAll({ tipo, estado, page = 1, limit = 10 } = {}) {
    if (this.#useDb) {
      const pool = getPool();
      const conditions = [];
      const params = [];
      if (tipo)   { params.push(tipo);   conditions.push(`tipo = $${params.length}`); }
      if (estado) { params.push(estado); conditions.push(`estado = $${params.length}`); }
      const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
      const { rows: countRows } = await pool.query(`SELECT COUNT(*) FROM proyectos ${where}`, params);
      const total = Number(countRows[0].count);
      params.push(limit, (page - 1) * limit);
      const { rows } = await pool.query(
        `SELECT * FROM proyectos ${where} ORDER BY created_at DESC LIMIT $${params.length - 1} OFFSET $${params.length}`,
        params
      );
      return { items: rows.map(r => this.#fromRow(r)), total };
    }
    let items = Array.from(this.#memory.values());
    if (tipo)   items = items.filter(p => p.tipo === tipo);
    if (estado) items = items.filter(p => p.estado === estado);
    const total = items.length;
    const start = (page - 1) * limit;
    return { items: items.slice(start, start + limit), total };
  }

  #fromRow(row) {
    return new Proyecto({
      id: row.id,
      promotorId: row.promotor_id,
      titulo: row.titulo,
      descripcion: row.descripcion,
      metaFinanciacion: Number(row.meta_financiacion),
      montoRecaudado: Number(row.monto_recaudado),
      estado: row.estado,
      tipo: row.tipo,
    });
  }
}
