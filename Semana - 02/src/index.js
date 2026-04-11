import { MemoryRepository } from './repositories/memory-repository.js';
import { ProyectoService } from './services/proyecto-service.js';
import { InversionService } from './services/inversion-service.js';
import { NotificacionConsola } from './services/notificacion-consola.js';
import { ProyectoValidator } from './validators/proyecto-validator.js';
import { InversionValidator } from './validators/inversion-validator.js';

const proyectoRepo   = new MemoryRepository();
const inversionRepo  = new MemoryRepository();
const retornoRepo    = new MemoryRepository();
const notificacion   = new NotificacionConsola();
const proyectoVal    = new ProyectoValidator();
const inversionVal   = new InversionValidator();

const proyectoService  = new ProyectoService(proyectoRepo, proyectoVal, notificacion);
const inversionService = new InversionService(inversionRepo, proyectoRepo, retornoRepo, inversionVal, notificacion);

console.log('=== CROWDFUNDING INMOBILIARIO - Semana 02 ===\n');

const proyecto = await proyectoService.publicar({
  promotorId:       'promotor-001',
  titulo:           'Edificio Residencial Norte',
  descripcion:      'Proyecto de 20 apartamentos en zona norte de Bogotá con alta valorización esperada.',
  metaFinanciacion: 500_000_000,
  tipo:             'PLUSVALIA',
});
console.log('[PROYECTO PUBLICADO]', proyecto.toJSON());

await proyectoService.aprobar(proyecto.id, 'admin-001');
console.log('[PROYECTO APROBADO] Estado:', proyecto.estado);

const inv1 = await inversionService.invertir({
  inversorId: 'inversor-001',
  proyectoId: proyecto.id,
  monto:      50_000_000,
});
console.log('[INVERSION 1]', inv1.toJSON());

const inv2 = await inversionService.invertir({
  inversorId: 'inversor-002',
  proyectoId: proyecto.id,
  monto:      100_000_000,
});
console.log('[INVERSION 2]', inv2.toJSON());

const retornos = await inversionService.distribuirRetornos(proyecto.id, 30_000_000);
console.log('[RETORNOS]');
retornos.forEach(r => console.log(' -', r.toJSON()));

const portafolio = await inversionService.listarPorInversor('inversor-001');
console.log('[PORTAFOLIO inversor-001]', portafolio.map(i => i.toJSON()));
