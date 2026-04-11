import { getPool } from './pool.js';

const migrations = [
  {
    name: '001_create_proyectos',
    sql: `
      CREATE TABLE IF NOT EXISTS proyectos (
        id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        promotor_id       VARCHAR(100) NOT NULL,
        titulo            VARCHAR(200) NOT NULL,
        descripcion       TEXT NOT NULL,
        meta_financiacion NUMERIC(15,2) NOT NULL,
        monto_recaudado   NUMERIC(15,2) NOT NULL DEFAULT 0,
        estado            VARCHAR(20) NOT NULL DEFAULT 'BORRADOR',
        tipo              VARCHAR(20) NOT NULL,
        created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
    `,
  },
  {
    name: '002_create_inversiones',
    sql: `
      CREATE TABLE IF NOT EXISTS inversiones (
        id                        UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        inversor_id               VARCHAR(100) NOT NULL,
        proyecto_id               UUID NOT NULL REFERENCES proyectos(id),
        monto                     NUMERIC(15,2) NOT NULL,
        porcentaje_participacion  NUMERIC(8,4) NOT NULL,
        estado                    VARCHAR(20) NOT NULL DEFAULT 'ACTIVA',
        fecha                     TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
    `,
  },
];

const runMigrations = async () => {
  const pool = getPool();
  if (!pool) {
    console.log('Sin base de datos configurada, saltando migraciones');
    return;
  }

  const client = await pool.connect();
  try {
    await client.query(`
      CREATE TABLE IF NOT EXISTS _migrations (
        name       VARCHAR(100) PRIMARY KEY,
        applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
    `);

    for (const migration of migrations) {
      const { rows } = await client.query(
        'SELECT name FROM _migrations WHERE name = $1',
        [migration.name]
      );

      if (rows.length === 0) {
        await client.query(migration.sql);
        await client.query('INSERT INTO _migrations (name) VALUES ($1)', [migration.name]);
        console.log(`Migración aplicada: ${migration.name}`);
      } else {
        console.log(`Migración ya aplicada: ${migration.name}`);
      }
    }

    console.log('Migraciones completadas');
  } finally {
    client.release();
  }
};

runMigrations()
  .then(() => { console.log('Script de migración finalizado'); process.exit(0); })
  .catch((err) => { console.error('Error en migraciones:', err); process.exit(1); });
