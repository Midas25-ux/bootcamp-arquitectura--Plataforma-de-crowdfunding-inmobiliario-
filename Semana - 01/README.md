# Sistema de Crowdfunding Inmobiliario - Proyecto Bootcamp

## 1️⃣ ¿Qué Problema Resuelve?

En Colombia muchas personas quieren invertir en finca raíz pero no tienen el capital para comprar un inmueble completo. Al mismo tiempo, los promotores inmobiliarios necesitan financiación para sacar adelante sus proyectos sin depender únicamente de bancos o grandes fondos.

Este sistema conecta a pequeños inversores con proyectos inmobiliarios reales. Cada inversor puede aportar desde montos bajos, obtener un porcentaje de participación proporcional y recibir retornos cuando el proyecto genera ingresos por arriendo, venta o valorización.

Lo usan inversores que quieren diversificar su capital, promotores que necesitan financiar obras, y un administrador que garantiza que solo proyectos verificados lleguen al público.

---

## 2️⃣ Usuarios Principales

1. **Inversor**: Explora proyectos disponibles, aporta capital, consulta su portafolio y recibe retornos proporcionales a su participación.
2. **Promotor Inmobiliario**: Publica proyectos, sube documentación, reporta avance de obra y solicita distribución de retornos.
3. **Administrador**: Revisa y aprueba proyectos antes de publicarlos, gestiona usuarios y supervisa el estado general de la plataforma.

---

## 3️⃣ Funcionalidades Principales

- [ ] Registro e inicio de sesión con roles diferenciados (Inversor / Promotor / Admin)
- [ ] Catálogo de proyectos con filtros por ciudad, tipo y rentabilidad esperada
- [ ] Proceso de inversión: selección de monto, confirmación y registro de participación
- [ ] Panel del inversor: portafolio, historial de aportes y retornos recibidos
- [ ] Gestión de proyectos por el promotor: publicación, documentos y actualizaciones de avance
- [ ] Flujo de aprobación por el administrador antes de que un proyecto salga al público
- [ ] Cálculo y distribución de retornos proporcionales al porcentaje de participación

---

## 4️⃣ Decisiones Iniciales

### Metodología de Desarrollo

**Elegí**: Scrum

**¿Por qué?**: El proyecto crece semana a semana con nuevos conceptos (SOLID, patrones, Docker, seguridad). Trabajar en sprints semanales permite entregar algo funcional cada vez y ajustar decisiones arquitectónicas sin perder el hilo del producto.

### Arquitectura Inicial

**Elegí**: Monolito N-Capas

**¿Por qué?**: Empezar con capas bien definidas (presentación, lógica de negocio, acceso a datos) ayuda a entender el dominio antes de fragmentarlo. Las reglas de negocio del crowdfunding, como el cálculo de participaciones y la distribución de retornos, conviene tenerlas juntas al principio. Desde la semana 06 se evalúa migrar a arquitectura hexagonal.

### Tecnologías

- **Backend**: Node.js + Express
- **Base de datos**: PostgreSQL
- **Frontend**: React
- **Autenticación**: JWT

---

**Autor**: Brayan Moreno
**Fecha**: Febrero 2026
**Bootcamp**: Arquitectura de Software - SENA
