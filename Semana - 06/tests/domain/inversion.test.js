import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { Inversion } from '../../src/domain/aggregates/inversion.aggregate.js';

describe('Inversion aggregate', () => {
  const datosValidos = {
    inversorId: 'inv-001',
    proyectoId: 'proj-001',
    monto: 10_000_000,
    metaFinanciacion: 100_000_000,
  };

  it('crea una inversión activa con porcentaje correcto', () => {
    const inv = new Inversion(datosValidos);
    assert.equal(inv.estado, 'ACTIVA');
    assert.equal(inv.porcentajeParticipacion, 10);
  });

  it('emite evento InversionRegistrada al crearse', () => {
    const inv = new Inversion(datosValidos);
    const events = inv.pullEvents();
    assert.equal(events.length, 1);
    assert.equal(events[0].type, 'InversionRegistrada');
  });

  it('cancela una inversión activa', () => {
    const inv = new Inversion(datosValidos);
    inv.pullEvents();
    inv.cancelar();
    assert.equal(inv.estado, 'CANCELADA');
    const events = inv.pullEvents();
    assert.equal(events[0].type, 'InversionCancelada');
  });

  it('no permite cancelar una inversión ya cancelada', () => {
    const inv = new Inversion(datosValidos);
    inv.cancelar();
    assert.throws(() => inv.cancelar(), /activas/);
  });

  it('lanza error si el monto es menor al mínimo', () => {
    assert.throws(() => new Inversion({ ...datosValidos, monto: 100_000 }), /MontoInversion/);
  });
});
