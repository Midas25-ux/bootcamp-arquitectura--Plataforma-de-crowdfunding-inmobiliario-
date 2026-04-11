# Crowdfunding Inmobiliario — Semana 08

## Capa de seguridad agregada

| Mecanismo | Implementación |
|-----------|---------------|
| Autenticación | JWT (jsonwebtoken) |
| Contraseñas | bcrypt hash |
| Autorización | RBAC con middleware `authorize` |
| Headers seguros | Helmet |
| Rate limiting | express-rate-limit (10 req/15min en /auth, 100 req/min en /api) |
| CORS | Lista blanca de orígenes |
| Validación de entrada | Zod schemas |

## Roles del dominio

| Rol | Acciones permitidas |
|-----|---------------------|
| INVERSOR | Ver proyectos, registrar y cancelar sus inversiones |
| PROMOTOR | Publicar proyectos propios, ver inversiones |
| ADMIN | Aprobar proyectos, acceso total |

## Cómo ejecutar

```bash
# 1. Configurar variables de entorno
cp .env.example .env
# Editar .env — mínimo JWT_SECRET con 32+ caracteres

# 2. Instalar dependencias
pnpm install

# 3. Arrancar
pnpm start
```

## Endpoints

### Autenticación (sin token)
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | /auth/register | Registrar usuario (rol: INVERSOR / PROMOTOR / ADMIN) |
| POST | /auth/login | Login — devuelve JWT |

### Proyectos (requieren Bearer token)
| Método | Endpoint | Roles permitidos |
|--------|----------|-----------------|
| GET | /api/v1/proyectos | Todos |
| POST | /api/v1/proyectos | PROMOTOR, ADMIN |
| GET | /api/v1/proyectos/:id | Todos |
| PATCH | /api/v1/proyectos/:id/aprobar | ADMIN |
| GET | /api/v1/proyectos/:id/inversiones | Todos |
| POST | /api/v1/proyectos/:id/inversiones | INVERSOR |
| PATCH | /api/v1/proyectos/:id/inversiones/:invId/cancelar | INVERSOR, ADMIN |

## Flujo de prueba rápido

```bash
# 1. Registrar un admin
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@test.com","password":"password123","role":"ADMIN"}'

# 2. Login
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@test.com","password":"password123"}'

# 3. Usar el token en rutas protegidas
curl http://localhost:3000/api/v1/proyectos \
  -H "Authorization: Bearer <token>"
```

## Tests

```bash
pnpm test
```

---

**Autor**: Brayan Moreno
**Fecha**: Febrero 2026
**Bootcamp**: Arquitectura de Software - SENA
