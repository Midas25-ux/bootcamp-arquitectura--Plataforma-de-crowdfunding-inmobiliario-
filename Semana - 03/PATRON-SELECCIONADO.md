# ADR-003: Selección de Patrón Arquitectónico para Crowdfunding Inmobiliario

## Estado

Aceptado

## Fecha

Febrero 2026

## Contexto

### Descripción del Dominio

Plataforma que conecta inversores con proyectos inmobiliarios. Los inversores aportan capital, obtienen un porcentaje de participación y reciben retornos proporcionales. Los promotores publican proyectos y reportan avances. Un administrador aprueba proyectos antes de que salgan al público.

### Requisitos Identificados

- **Funcionales**: registro de inversores y promotores, publicación y aprobación de proyectos, proceso de inversión con cálculo de participación, distribución de retornos, panel de portafolio por inversor.
- **No Funcionales**: trazabilidad de transacciones financieras, separación clara entre reglas de negocio e infraestructura, facilidad para cambiar la base de datos o agregar nuevos canales de notificación sin tocar el dominio.

### Restricciones

- **Equipo**: desarrollador individual, nivel intermedio
- **Tiempo**: 9 semanas, una iteración por semana
- **Presupuesto**: sin costo de infraestructura en etapas tempranas
- **Tecnología**: JavaScript ES2023, Node.js, Express

## Análisis de Requisitos No Funcionales

| Requisito       | Nivel  | Justificación |
|-----------------|--------|---------------|
| Escalabilidad   | Medio  | El volumen de usuarios crece gradualmente, no hay picos extremos en etapa inicial |
| Performance     | Medio  | Las operaciones financieras requieren consistencia más que velocidad extrema |
| Mantenibilidad  | Alto   | Las reglas de negocio (cálculo de retornos, validaciones) cambian con regulaciones |
| Disponibilidad  | Alto   | Una plataforma financiera no puede estar caída cuando un inversor quiere operar |
| Seguridad       | Alto   | Se manejan datos financieros y personales sensibles |

## Opciones Evaluadas

### Opción 1: Monolito en Capas (N-Layer)

**Descripción**: Una sola aplicación dividida en capas horizontales: presentación, lógica de negocio y acceso a datos. Cada capa solo se comunica con la inmediatamente inferior.

**Pros**:
- Simple de implementar y entender
- Despliegue sencillo
- Suficiente para proyectos de tamaño medio

**Contras**:
- Las capas se acoplan fácilmente si no hay disciplina
- Difícil de testear la lógica de negocio sin levantar toda la app
- Cambiar la base de datos implica tocar múltiples capas

### Opción 2: Arquitectura Hexagonal (Ports & Adapters)

**Descripción**: El dominio está en el centro y no depende de nada externo. Todo lo que entra o sale pasa por puertos (interfaces) que el dominio define. Los adaptadores implementan esos puertos para conectar con Express, PostgreSQL, servicios de email, etc.

**Pros**:
- El dominio es completamente independiente de frameworks y bases de datos
- Testeable sin infraestructura real
- Cambiar un adaptador (por ejemplo, de PostgreSQL a MongoDB) no toca el dominio
- Alineado con los principios SOLID ya aplicados en semana 02

**Contras**:
- Más archivos y estructura inicial que un monolito simple
- Requiere disciplina para no romper la regla de dependencias

### Opción 3: Microservicios

**Descripción**: Cada funcionalidad (proyectos, inversiones, notificaciones) es un servicio independiente con su propia base de datos, desplegado por separado y comunicado por API o mensajería.

**Pros**:
- Escalabilidad independiente por servicio
- Equipos pueden trabajar en paralelo

**Contras**:
- Complejidad operacional muy alta para un equipo de una persona
- Requiere infraestructura de orquestación (Kubernetes, API Gateway)
- Prematuro para el tamaño actual del dominio

## Matriz de Selección

| Criterio              | Peso | N-Layer        | Hexagonal      | Microservicios |
|-----------------------|------|----------------|----------------|----------------|
| Mantenibilidad        | 30%  | 3 × 30% = 0.90 | 5 × 30% = 1.50 | 4 × 30% = 1.20 |
| Testeabilidad         | 25%  | 2 × 25% = 0.50 | 5 × 25% = 1.25 | 4 × 25% = 1.00 |
| Simplicidad inicial   | 20%  | 5 × 20% = 1.00 | 4 × 20% = 0.80 | 1 × 20% = 0.20 |
| Separación de dominio | 15%  | 2 × 15% = 0.30 | 5 × 15% = 0.75 | 4 × 15% = 0.60 |
| Escalabilidad futura  | 10%  | 2 × 10% = 0.20 | 4 × 10% = 0.40 | 5 × 10% = 0.50 |
| **TOTAL**             | 100% | **2.90**       | **4.70**       | **3.50**       |

## Decisión

Hemos decidido usar **Arquitectura Hexagonal (Ports & Adapters)** para el sistema de Crowdfunding Inmobiliario.

### Justificación Principal

El dominio financiero tiene reglas de negocio que cambian con frecuencia (mínimos de inversión, tipos de retorno, validaciones regulatorias). Con arquitectura hexagonal, esas reglas viven en el centro y nunca dependen de Express, PostgreSQL ni ningún framework. Esto permite testear toda la lógica de negocio sin levantar infraestructura y cambiar adaptadores sin tocar el dominio. Además, la estructura de puertos y adaptadores es la evolución natural del trabajo SOLID de semana 02, donde ya se aplicó DIP con interfaces e inyección de dependencias.

### Resultado de la Matriz de Decisión

| Patrón          | Score |
|-----------------|:-----:|
| N-Layer         | 2.90  |
| Hexagonal       | 4.70  |
| Microservicios  | 3.50  |

**Ganador**: Arquitectura Hexagonal

## Consecuencias

### Positivas

- El dominio (entidades, servicios, reglas) es completamente portable
- Los tests unitarios no necesitan base de datos ni servidor HTTP
- Agregar un nuevo canal de notificación (email, SMS) solo requiere un nuevo adaptador
- Preparado para migrar a microservicios en semanas posteriores si se justifica

### Negativas (Trade-offs Aceptados)

- Más archivos y carpetas que un monolito simple
- La curva de entrada es mayor para alguien que no conoce el patrón

### Riesgos y Mitigación

| Riesgo | Probabilidad | Impacto | Mitigación |
|--------|:------------:|:-------:|------------|
| Romper la regla de dependencias (dominio importa infraestructura) | Medio | Alto | Revisión en cada PR, linting de imports |
| Sobre-ingeniería en etapas tempranas | Bajo | Medio | Implementar solo los puertos que el dominio necesita hoy |

## Diagrama de Arquitectura

```
┌─────────────────────────────────────────────────────────┐
│                    ADAPTADORES PRIMARIOS                 │
│              (quien llama al dominio)                    │
│                                                          │
│   ┌──────────────┐          ┌──────────────────────┐    │
│   │  REST API    │          │   CLI / Tests         │    │
│   │  (Express)   │          │   (index.js)          │    │
└───┴──────┬───────┴──────────┴──────────┬────────────┴───┘
           │ Puerto Primario              │
           ▼                             ▼
┌──────────────────────────────────────────────────────────┐
│                      DOMINIO                             │
│                                                          │
│   ┌─────────────┐   ┌──────────────┐   ┌─────────────┐  │
│   │  Proyecto   │   │  Inversion   │   │   Retorno   │  │
│   │  (entidad)  │   │  (entidad)   │   │  (entidad)  │  │
│   └─────────────┘   └──────────────┘   └─────────────┘  │
│                                                          │
│   ┌──────────────────────┐  ┌───────────────────────┐   │
│   │   ProyectoService    │  │   InversionService    │   │
│   │   (lógica negocio)   │  │   (lógica negocio)    │   │
│   └──────────────────────┘  └───────────────────────┘   │
│                                                          │
│   Puertos secundarios (interfaces):                      │
│   ┌──────────────┐   ┌──────────────────────────────┐   │
│   │  Repository  │   │     NotificacionService       │   │
│   │  (interfaz)  │   │        (interfaz)             │   │
│   └──────┬───────┘   └──────────────┬───────────────┘   │
└──────────┼───────────────────────────┼───────────────────┘
           │ Puerto Secundario          │
           ▼                           ▼
┌──────────────────────────────────────────────────────────┐
│                  ADAPTADORES SECUNDARIOS                 │
│              (infraestructura concreta)                  │
│                                                          │
│   ┌──────────────────┐      ┌──────────────────────┐    │
│   │ MemoryRepository │      │  NotificacionConsola  │    │
│   │ (→ PostgreSQL)   │      │  (→ Email / SMS)      │    │
│   └──────────────────┘      └──────────────────────┘    │
└──────────────────────────────────────────────────────────┘
```

## Notas Adicionales

- **Próximos pasos**: Semana 04 diseña las APIs REST sobre esta arquitectura, definiendo los endpoints y contratos de cada puerto primario.
- **Referencias**: "Hexagonal Architecture" — Alistair Cockburn (2005); "Clean Architecture" — Robert C. Martin (2017)
