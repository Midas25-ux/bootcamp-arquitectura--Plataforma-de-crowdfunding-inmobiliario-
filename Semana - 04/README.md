# Crowdfunding Inmobiliario - API REST

## Dominio

Plataforma de inversión inmobiliaria colectiva. Permite publicar proyectos, aprobarlos y registrar inversiones con cálculo automático de participación.

## Cómo ejecutar

1. `pnpm install`
2. `pnpm start`
3. API en `http://localhost:3000/api/v1`
4. Documentación en `http://localhost:3000/api-docs`

## Endpoints implementados

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | /api/v1/proyectos | Listar proyectos (paginado, filtros por tipo y estado) |
| POST | /api/v1/proyectos | Publicar un proyecto |
| GET | /api/v1/proyectos/:id | Obtener proyecto por ID |
| PATCH | /api/v1/proyectos/:id | Actualizar proyecto (solo en BORRADOR) |
| PATCH | /api/v1/proyectos/:id/aprobar | Aprobar proyecto |
| DELETE | /api/v1/proyectos/:id | Eliminar proyecto (solo en BORRADOR) |
| GET | /api/v1/proyectos/:id/inversiones | Listar inversiones del proyecto |
| POST | /api/v1/proyectos/:id/inversiones | Registrar inversión |
| GET | /api/v1/proyectos/:id/inversiones/:invId | Obtener inversión |
| PATCH | /api/v1/proyectos/:id/inversiones/:invId/cancelar | Cancelar inversión |

## Decisiones de diseño

- Las inversiones son sub-recursos de proyectos (`/proyectos/:id/inversiones`) porque una inversión no existe sin un proyecto.
- El porcentaje de participación se calcula automáticamente al invertir: `monto / metaFinanciacion * 100`.
- Los proyectos solo se pueden editar o eliminar en estado `BORRADOR`. Una vez aprobados, son inmutables en sus datos base.
- El manejo de errores es centralizado en `error-handler.js`; los servicios lanzan `ApiError` con el código HTTP correspondiente.

## Documentos

- [openapi.yaml](openapi.yaml) - Especificación OpenAPI 3.0
- [docs/diagrama-componentes.md](docs/diagrama-componentes.md) - Diagrama de componentes
- [tests/api.http](tests/api.http) - Colección de pruebas

---

**Autor**: Brayan Moreno
**Fecha**: Febrero 2026
**Bootcamp**: Arquitectura de Software - SENA
