# Crowdfunding Inmobiliario — Semana 05

## Patrones aplicados

| Categoría      | Patrón    | Dónde                          |
|----------------|-----------|--------------------------------|
| Creacional     | Singleton | `singleton-logger.js`          |
| Creacional     | Factory   | `factory-proyecto.js`          |
| Estructural    | Decorator | `decorator-repositorio.js`     |
| Estructural    | Facade    | `facade-crowdfunding.js`       |
| Comportamiento | Observer  | `observer-eventos.js`          |
| Comportamiento | Strategy  | `strategy-retorno.js`          |

## Cómo ejecutar

1. `pnpm install`
2. `pnpm start`
3. API en `http://localhost:3000/api/v1`

## Endpoints nuevos respecto a semana 04

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | /api/v1/proyectos/:id/retorno-estimado?monto=X | Estima el retorno según tipo de proyecto (Facade + Strategy) |

## Documentos

- [docs/patrones-aplicados.md](docs/patrones-aplicados.md) — decisiones y comparación antes/después
- [docs/diagramas/](docs/diagramas/) — diagramas Mermaid por patrón

## Relación entre patrones

El **Singleton** (logger) es usado por el **Decorator** (repositorio con log) y por los handlers del **Observer** (eventBus). El **Factory** centraliza la creación de entidades en los servicios. La **Facade** coordina servicios y usa la **Strategy** para calcular retornos sin que el controller sepa nada de esa lógica.

---

**Autor**: Brayan Moreno
**Fecha**: Febrero 2026
**Bootcamp**: Arquitectura de Software - SENA
