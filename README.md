# Crowdfunding Inmobiliario

Proyecto desarrollado durante el bootcamp de Arquitectura de Software del SENA. El sistema conecta inversores con proyectos inmobiliarios reales en Colombia. Cada inversor aporta capital desde montos bajos, obtiene un porcentaje de participación proporcional y recibe retornos cuando el proyecto genera ingresos.

## El problema que resuelve

Comprar un inmueble completo en Colombia requiere capital que la mayoría no tiene. Al mismo tiempo, los promotores inmobiliarios necesitan financiación sin depender únicamente de bancos. Este sistema hace posible que varias personas inviertan en un mismo proyecto, cada una con lo que puede, y reciban retornos proporcionales a su participación.

## Usuarios

- Inversor: explora proyectos, aporta capital, consulta su portafolio y recibe retornos.
- Promotor: publica proyectos, reporta avance de obra y solicita distribución de retornos.
- Administrador: aprueba proyectos antes de que salgan al público y supervisa la plataforma.

## Evolución semana a semana

| Semana | Contenido |
|--------|-----------|
| 01 | Análisis del dominio, usuarios, funcionalidades y decisiones iniciales |
| 02 | Principios SOLID aplicados — entidades, repositorios, servicios, validadores |
| 03 | ADR — selección de arquitectura hexagonal sobre N-Layer y microservicios |
| 04 | API REST con Express, CRUD completo, paginación, Swagger UI |
| 05 | 6 patrones de diseño: Singleton, Factory, Decorator, Observer, Strategy, Facade |
| 06 | Arquitectura Hexagonal completa con Value Objects, Aggregates y 14 tests |
| 07 | Containerización con Docker, multi-stage build, docker-compose, 12-Factor App |
| 08 | Seguridad: JWT, bcrypt, RBAC por roles, Helmet, rate limiting, Zod |


## Cómo correr cada semana

Semana 02 — script de demostración:
```bash
cd "Semana - 02"
pnpm install
node src/index.js
```

Semanas 04 a 08 — servidor Express:
```bash
cd "Semana - 0X"
pnpm install
# Semana 08 y 09 requieren JWT_SECRET
JWT_SECRET=un-secreto-de-al-menos-32-caracteres node src/server.js
```

Semana 06 — tests sin servidor ni base de datos:
```bash
cd "Semana - 06"
pnpm test
```

Semana 07 — con Docker:
```bash
cd "Semana - 07"
cp .env.example .env
docker compose up --build
```

## Tecnologías

Node.js, Express, PostgreSQL, JWT, bcryptjs, Zod, Helmet, Docker

## Roles y acceso (Semanas 08 y 09)

| Rol | Puede |
|-----|-------|
| INVERSOR | Ver proyectos, registrar y cancelar inversiones |
| PROMOTOR | Publicar proyectos propios |
| ADMIN | Aprobar proyectos, acceso total |

Usuarios de prueba (password: `password123`):
- `admin@crowdfunding.co` — ADMIN
- `constructora.norte@bogota.co` — PROMOTOR
- `carlos.ruiz@gmail.com` — INVERSOR

---

Autor: Brayan Moreno
Bootcamp: Arquitectura de Software — SENA, 2026
