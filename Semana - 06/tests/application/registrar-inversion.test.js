import { describe, it, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { RegistrarInversionUseCase } from '../../src/application/use-cases/registrar-inversion.use-case.js';
import { Proyecto } from '../../src/domain/entities/proyecto.entity.js';
import { InversionDomainService } from '../../src/domain/services/inversion.domain-service.js';

describe('RegistrarInversionUseCase', () => {
  let proyectoRepo;
  let inversionRepo;
  let notificationMock;
  let useCase;

  const proyectoActivo = () => {
    const p = new Proyecto({
      promotorId: 'promotor-001',
      titulo: 'Edificio Norte',
      descripcion: 'Proyecto de 20 apartamentos en zona norte de Bogotá.',
      metaFinanciacion: 100_000_000,
      tipo: 'PLUSVALIA',
    });
    p.aprobar();
    return p;
  };

  beforeEach(() => {
    proyectoRepo = {
      data: new Map(),
      findById(id)   { return Promise.resolve(this.data.get(id) ?? null); },
      save(entity)   { this.data.set(entity.id, entity); return Promise.resolve(entity); },
    };

    inversionRepo = {
      data: [],
      findActivosByProyecto: () => Promise.resolve([]),
      save(inv) { this.data.push(inv); return Promise.resolve(inv); },
    };

    notificationMock = { inversionRegistrada: () => Promise.resolve() };

    useCase = new RegistrarInversionUseCase({
      proyectoRepository:  proyectoRepo,
      inversionRepository: inversionRepo,
      notificationPort:    notificationMock,
      domainService:       new InversionDomainService(),
    });
  });

  it('registra una inversión válida', async () => {
    const proyecto = proyectoActivo();
    proyectoRepo.data.set(proyecto.id, proyecto);

    const inversion = await useCase.execute({
      inversorId: 'inv-001',
      proyectoId: proyecto.id,
      monto: 10_000_000,
    });

    assert.equal(inversion.estado, 'ACTIVA');
    assert.equal(inversion.porcentajeParticipacion, 10);
    assert.equal(inversionRepo.data.length, 1);
  });

  it('lanza error si el proyecto no existe', async () => {
    await assert.rejects(
      () => useCase.execute({ inversorId: 'inv-001', proyectoId: 'no-existe', monto: 10_000_000 }),
      /no encontrado/
    );
  });

  it('lanza error si el proyecto no está activo', async () => {
    const proyecto = new Proyecto({
      promotorId: 'promotor-001',
      titulo: 'Edificio Norte',
      descripcion: 'Proyecto de 20 apartamentos en zona norte de Bogotá.',
      metaFinanciacion: 100_000_000,
      tipo: 'PLUSVALIA',
    });
    proyectoRepo.data.set(proyecto.id, proyecto);

    await assert.rejects(
      () => useCase.execute({ inversorId: 'inv-001', proyectoId: proyecto.id, monto: 10_000_000 }),
      /activo/
    );
  });
});
