import express from 'express';
import { ProyectoRepository } from './repositories/proyecto.repository.js';
import { InversionRepository } from './repositories/inversion.repository.js';
import { RepositorioConLog } from './patterns/decorator-repositorio.js';
import { ProyectoService } from './services/proyecto.service.js';
import { InversionService } from './services/inversion.service.js';
import { CrowdfundingFacade } from './patterns/facade-crowdfunding.js';
import { ProyectoController } from './controllers/proyecto.controller.js';
import { InversionController } from './controllers/inversion.controller.js';
import { proyectoRoutes } from './routes/proyecto.routes.js';
import { inversionRoutes } from './routes/inversion.routes.js';
import { errorHandler } from './middleware/error-handler.js';

const app = express();
app.use(express.json());

// Decorator: repositorios con logging automático
const proyectoRepo  = new RepositorioConLog(new ProyectoRepository(), 'ProyectoRepository');
const inversionRepo = new RepositorioConLog(new InversionRepository(), 'InversionRepository');

// Servicios
const proyectoSvc   = new ProyectoService(proyectoRepo);
const inversionSvc  = new InversionService(inversionRepo, proyectoRepo);

// Facade: coordina ambos servicios
const facade = new CrowdfundingFacade(proyectoSvc, inversionSvc);

// Controllers
const proyectoCtrl  = new ProyectoController(proyectoSvc, facade);
const inversionCtrl = new InversionController(inversionSvc);

// Rutas
app.use('/api/v1/proyectos', proyectoRoutes(proyectoCtrl));
app.use('/api/v1/proyectos/:id/inversiones', inversionRoutes(inversionCtrl));

app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
