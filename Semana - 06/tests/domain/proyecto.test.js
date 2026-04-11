import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { Proyecto } from '../../src/domain/entities/proyecto.entity.js';

describe('Proyecto entity', () => {
  const datosValidos = {
    promotorId: 'promotor-001',
    titulo: 'Edificio Norte',
    descripcion: 'Proyecto de 20 apartamentos en zona norte de Bogotá.',
    metaFinanciacion: 500_000_000,
    tipo: 'PLUSVALIA',
  };

  it('crea un proyecto en estado BORRADOR', () => {
    const p = new Proyecto(datosValidos);
    assert.equal(p.estado, 'BORRADOR');
    assert.equal(p.montoRecaudado, 0);
  });

  it('aprueba un proyecto en BORRADOR', () => {
    const p = new Proyecto(datosValidos);
    p.aprobar();
    assert.equal(p.estado, 'ACTIVO');
  });

  it('no permite aprobar un proyecto ya activo', () => {
    const p = new Proyecto(datosValidos);
    p.aprobar();
    assert.throws(() => p.aprobar(), /BORRADOR/);
  });

  it('pasa a FINANCIADO cuando se alcanza la meta', () => {
    const p = new Proyecto({ ...datosValidos, metaFinanciacion: 10_000_000 });
    p.aprobar();
    p.recibirAporte(10_000_000);
    assert.equal(p.estado, 'FINANCIADO');
  });

  it('lanza error si el título es muy corto', () => {
    assert.throws(() => new Proyecto({ ...datosValidos, titulo: 'Ed' }), /título/);
  });

  it('lanza error si el tipo es inválido', () => {
    assert.throws(() => new Proyecto({ ...datosValidos, tipo: 'INVALIDO' }), /Tipo/);
  });
});
