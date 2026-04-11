# Crowdfunding Inmobiliario Cloud

API REST para gestión de proyectos de inversión inmobiliaria colectiva. Cloud native, containerizada con Docker.

## Inicio Rápido (Desarrollo)

```bash
# 1. Configurar variables de entorno
cp .env.example .env
# Editar .env con tus credenciales reales

# 2. Levantar todos los servicios
docker compose up --build

# 3. Verificar que funciona
curl http://localhost:3000/health
curl http://localhost:3000/api/v1/proyectos
```

## Detener Servicios

```bash
docker compose down          # Detener (conservar datos)
docker compose down -v       # Detener + borrar volúmenes (borra BD)
```

## Producción

```bash
docker compose -f docker-compose.yml -f docker-compose.prod.yml up -d
```

## URLs Disponibles

| Servicio | URL |
|----------|-----|
| API Crowdfunding | http://localhost:3000 |
| Health check | http://localhost:3000/health |
| Readiness check | http://localhost:3000/ready |
| pgAdmin | http://localhost:5050 |

## Endpoints

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | /api/v1/proyectos | Listar proyectos |
| POST | /api/v1/proyectos | Publicar proyecto |
| GET | /api/v1/proyectos/:id | Obtener proyecto |
| PATCH | /api/v1/proyectos/:id/aprobar | Aprobar proyecto |
| GET | /api/v1/proyectos/:id/inversiones | Listar inversiones |
| POST | /api/v1/proyectos/:id/inversiones | Registrar inversión |
| PATCH | /api/v1/proyectos/:id/inversiones/:invId/cancelar | Cancelar inversión |

## Sin Docker (desarrollo local)

```bash
pnpm install
pnpm start
# Sin DATABASE_URL configurada, usa repositorios en memoria
```

## Principios 12-Factor aplicados

- III. Config: toda la configuración viene de variables de entorno (`src/config.js`)
- VI. Processes: la app es stateless, el estado vive en PostgreSQL
- IX. Disposability: graceful shutdown con SIGTERM/SIGINT
- XI. Logs: salida estructurada en JSON a stdout

---

**Autor**: Brayan Moreno
**Fecha**: Febrero 2026
**Bootcamp**: Arquitectura de Software - SENA
