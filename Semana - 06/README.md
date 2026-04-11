# Crowdfunding Inmobiliario — Semana 06

## Arquitectura

Hexagonal (Ports & Adapters). El dominio no depende de Express, ni de ningún repositorio concreto. Todo lo externo entra y sale por puertos.

## Estructura

```
src/
├── domain/
│   ├── entities/         proyecto.entity.js, inversor.entity.js
│   ├── value-objects/    meta-financiacion.vo.js, monto-inversion.vo.js
│   ├── aggregates/       inversion.aggregate.js
│   ├── services/         inversion.domain-service.js
│   └── ports/
│       ├── primary/      proyecto-service.port.js
│       └── secondary/    proyecto.repository.port.js, inversion.repository.port.js, notification.port.js
├── application/
│   └── use-cases/        publicar-proyecto, aprobar-proyecto, consultar-proyectos, registrar-inversion
├── infrastructure/
│   ├── repositories/     in-memory-proyecto, in-memory-inversion
│   └── notifications/    console-notification.adapter.js
├── interfaces/
│   └── http/             proyecto.controller.js, inversion.controller.js
└── main.js
```

## Cómo ejecutar

1. `pnpm install`
2. `pnpm start` — API en `http://localhost:3000/api/v1/proyectos`
3. `pnpm test` — tests sin servidor ni BD

## Endpoints

| Método | Endpoint | Caso de uso |
|--------|----------|-------------|
| GET | /api/v1/proyectos | ConsultarProyectosUseCase |
| POST | /api/v1/proyectos | PublicarProyectoUseCase |
| PATCH | /api/v1/proyectos/:id/aprobar | AprobarProyectoUseCase |
| GET | /api/v1/proyectos/:id/inversiones | InMemoryInversionRepository |
| POST | /api/v1/proyectos/:id/inversiones | RegistrarInversionUseCase |
| PATCH | /api/v1/proyectos/:id/inversiones/:invId/cancelar | Inversion.cancelar() |

## Reglas de negocio (viven en el dominio)

- `Proyecto`: título mínimo 5 caracteres, descripción mínimo 20, meta mínima 10M COP, tipo en [ARRIENDO, VENTA, PLUSVALIA]
- `MetaFinanciacion` VO: mínimo 10.000.000 COP, inmutable
- `MontoInversion` VO: mínimo 500.000 COP, calcula porcentaje de participación
- `Inversion` aggregate: solo se puede cancelar si está ACTIVA, emite eventos de dominio
- `InversionDomainService`: valida que el proyecto esté ACTIVO y no haya alcanzado su meta

---

**Autor**: Brayan Moreno
**Fecha**: Febrero 2026
**Bootcamp**: Arquitectura de Software - SENA
