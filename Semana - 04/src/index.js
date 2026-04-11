import express from 'express';
import { ProyectoRepository } from './repositories/proyecto.repository.js';
import { InversionRepository } from './repositories/inversion.repository.js';
import { ProyectoService } from './services/proyecto.service.js';
import { InversionService } from './services/inversion.service.js';
import { ProyectoController } from './controllers/proyecto.controller.js';
import { InversionController } from './controllers/inversion.controller.js';
import { proyectoRoutes } from './routes/proyecto.routes.js';
import { inversionRoutes } from './routes/inversion.routes.js';
import { errorHandler } from './middleware/error-handler.js';
import { setupSwagger } from './swagger.js';

const app = express();
app.use(express.json());

// Dependencias
const proyectoRepo   = new ProyectoRepository();
const inversionRepo  = new InversionRepository();
const proyectoSvc    = new ProyectoService(proyectoRepo);
const inversionSvc   = new InversionService(inversionRepo, proyectoRepo);
const proyectoCtrl   = new ProyectoController(proyectoSvc);
const inversionCtrl  = new InversionController(inversionSvc);

// Rutas
app.use('/api/v1/proyectos', proyectoRoutes(proyectoCtrl));
app.use('/api/v1/proyectos/:id/inversiones', inversionRoutes(inversionCtrl));

// Swagger UI
setupSwagger(app);

// Error handler (debe ir al final)
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
  console.log(`Documentación en http://localhost:${PORT}/api-docs`);
});
