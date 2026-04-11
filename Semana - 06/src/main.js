import express from 'express';
import { InMemoryProyectoRepository }  from './infrastructure/repositories/in-memory-proyecto.repository.js';
import { InMemoryInversionRepository } from './infrastructure/repositories/in-memory-inversion.repository.js';
import { ConsoleNotificationAdapter }  from './infrastructure/notifications/console-notification.adapter.js';
import { InversionDomainService }      from './domain/services/inversion.domain-service.js';
import { PublicarProyectoUseCase }     from './application/use-cases/publicar-proyecto.use-case.js';
import { AprobarProyectoUseCase }      from './application/use-cases/aprobar-proyecto.use-case.js';
import { ConsultarProyectosUseCase }   from './application/use-cases/consultar-proyectos.use-case.js';
import { RegistrarInversionUseCase }   from './application/use-cases/registrar-inversion.use-case.js';
import { ProyectoController }          from './interfaces/http/proyecto.controller.js';
import { InversionController }         from './interfaces/http/inversion.controller.js';

const app = express();
app.use(express.json());

// Adaptadores secundarios
const proyectoRepo   = new InMemoryProyectoRepository();
const inversionRepo  = new InMemoryInversionRepository();
const notification   = new ConsoleNotificationAdapter();
const domainService  = new InversionDomainService();

// Casos de uso
const publicarUC  = new PublicarProyectoUseCase({ proyectoRepository: proyectoRepo, notificationPort: notification });
const aprobarUC   = new AprobarProyectoUseCase({ proyectoRepository: proyectoRepo, notificationPort: notification });
const consultarUC = new ConsultarProyectosUseCase({ proyectoRepository: proyectoRepo });
const registrarUC = new RegistrarInversionUseCase({
  proyectoRepository: proyectoRepo,
  inversionRepository: inversionRepo,
  notificationPort: notification,
  domainService,
});

// Adaptadores primarios (HTTP)
const proyectoCtrl  = new ProyectoController({ publicarUC, aprobarUC, consultarUC });
const inversionCtrl = new InversionController({ registrarUC, inversionRepository: inversionRepo });

// Rutas
const r = express.Router();
r.get('/',                              proyectoCtrl.listar);
r.post('/',                             proyectoCtrl.publicar);
r.get('/:id',                           proyectoCtrl.obtener);
r.patch('/:id/aprobar',                 proyectoCtrl.aprobar);
r.get('/:id/inversiones',               inversionCtrl.listarPorProyecto);
r.post('/:id/inversiones',              inversionCtrl.registrar);
r.patch('/:id/inversiones/:invId/cancelar', inversionCtrl.cancelar);

app.use('/api/v1/proyectos', r);

app.use((err, req, res, next) => {
  const status = err.statusCode ?? 500;
  res.status(status).json({
    success: false,
    error: { message: err.message, statusCode: status },
    timestamp: new Date().toISOString(),
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
