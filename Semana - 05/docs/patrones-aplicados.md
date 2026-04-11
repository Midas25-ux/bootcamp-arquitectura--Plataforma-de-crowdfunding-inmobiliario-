# Patrones de Diseño Aplicados — Crowdfunding Inmobiliario

---

## Patrón: Singleton — Logger

### Problema Original

Cada parte del código que necesitaba registrar algo hacía su propio `console.log` directo. No había forma de centralizar los logs ni consultarlos después.

### Antes (❌)

```js
// En inversion.service.js
console.log(`Inversión registrada: ${inversion.id}`);

// En proyecto.service.js
console.log(`Proyecto aprobado: ${proyecto.id}`);
```

### Después (✅)

```js
// singleton-logger.js — una sola instancia para toda la app
export const logger = new Logger();

// En cualquier parte del sistema
logger.info(`Inversión registrada — id: ${inversion.id}`);
```

### Principio SOLID Reforzado

SRP: el logger tiene una sola responsabilidad. Ningún servicio mezcla lógica de negocio con lógica de logging.

### Diagrama

Ver `diagramas/decorator-repositorio.md` (el logger es usado por el Decorator)

### Beneficios Obtenidos

- Un solo punto de control para todos los logs
- Los logs quedan en memoria y se pueden consultar con `logger.getLogs()`
- Fácil de reemplazar por Winston o Pino sin tocar los servicios

---

## Patrón: Factory Method — Creación de Entidades

### Problema Original

La creación de `Proyecto` e `Inversion` estaba dispersa en los servicios. El cálculo del porcentaje de participación se repetía cada vez que se creaba una inversión.

### Antes (❌)

```js
// En inversion.service.js
const porcentaje = (monto / proyecto.metaFinanciacion) * 100;
const inversion = new Inversion(
  `inv-${Date.now()}`,
  inversorId,
  proyectoId,
  monto,
  porcentaje
);
```

### Después (✅)

```js
// factory-proyecto.js
export class InversionFactory {
  static crear({ inversorId, proyectoId, monto, metaFinanciacion }) {
    const porcentaje = (monto / metaFinanciacion) * 100;
    return new Inversion(`inv-${Date.now()}`, inversorId, proyectoId, monto, porcentaje);
  }
}

// En inversion.service.js
const inversion = InversionFactory.crear({ inversorId, proyectoId, monto, metaFinanciacion: proyecto.metaFinanciacion });
```

### Principio SOLID Reforzado

OCP: si cambia la forma de generar IDs o el cálculo del porcentaje, solo se toca la Factory.

### Diagrama

Ver `diagramas/factory-proyecto.md`

### Beneficios Obtenidos

- La lógica de construcción está en un solo lugar
- Los servicios no saben cómo se construyen las entidades, solo las usan

---

## Patrón: Decorator — Repositorio con Logging

### Problema Original

Para agregar logging a las operaciones del repositorio había que modificar `ProyectoRepository` directamente, mezclando persistencia con logging.

### Antes (❌)

```js
// ProyectoRepository.save() tenía que incluir el log
async save(proyecto) {
  this.#data.set(proyecto.id, proyecto);
  console.log(`Guardado: ${proyecto.id}`); // mezclado con persistencia
  return proyecto;
}
```

### Después (✅)

```js
// RepositorioConLog envuelve cualquier repositorio sin modificarlo
const proyectoRepo = new RepositorioConLog(new ProyectoRepository(), 'ProyectoRepository');
```

### Principio SOLID Reforzado

OCP: `ProyectoRepository` no se modifica. El comportamiento extra se agrega desde afuera.

### Diagrama

Ver `diagramas/decorator-repositorio.md`

### Beneficios Obtenidos

- El repositorio original queda limpio
- El decorator se puede quitar o cambiar sin tocar nada más
- Se puede encadenar con otros decorators (caché, métricas)

---

## Patrón: Observer — Bus de Eventos

### Problema Original

Al aprobar un proyecto o registrar una inversión, no había forma de notificar a otras partes del sistema sin acoplar los servicios entre sí.

### Antes (❌)

```js
// ProyectoService tenía que conocer el NotificacionService directamente
await this.#notificacionService.notificar(adminId, `Proyecto aprobado`);
```

### Después (✅)

```js
// El servicio solo emite el evento, no sabe quién escucha
eventBus.emit('proyecto.aprobado', { proyecto });

// Los observers reaccionan de forma independiente
eventBus.on('proyecto.aprobado', ({ proyecto }) => {
  logger.info(`Proyecto aprobado — id: ${proyecto.id}`);
});
```

### Principio SOLID Reforzado

OCP: agregar un nuevo observer (email, SMS, webhook) no requiere tocar `ProyectoService`.

### Diagrama

Ver `diagramas/observer-proyecto.md`

### Beneficios Obtenidos

- Los servicios no están acoplados entre sí
- Agregar un nuevo efecto secundario es registrar un handler en el eventBus

---

## Patrón: Strategy — Cálculo de Retorno

### Problema Original

El cálculo del retorno dependía del tipo de proyecto. Sin Strategy, habría un `if/else` o `switch` en el servicio que crecería con cada nuevo tipo.

### Antes (❌)

```js
// En el servicio, lógica condicional mezclada
if (proyecto.tipo === 'ARRIENDO') retorno = monto * 0.08;
else if (proyecto.tipo === 'VENTA') retorno = monto * 0.15;
else retorno = monto * 0.12;
```

### Después (✅)

```js
// Cada tipo tiene su propia clase con la misma interfaz
const estrategias = {
  ARRIENDO:  new RetornoArriendo(),
  VENTA:     new RetornoVenta(),
  PLUSVALIA: new RetornoPlusvalia(),
};

export function calcularRetorno(tipo, monto, porcentaje) {
  return estrategias[tipo].calcular(monto, porcentaje);
}
```

### Principio SOLID Reforzado

OCP: agregar un nuevo tipo de proyecto (ej: `DESARROLLO`) solo requiere una nueva clase, sin tocar las existentes.

### Diagrama

Ver `diagramas/strategy-retorno.md`

### Beneficios Obtenidos

- Cada estrategia es testeable de forma independiente
- El código condicional desaparece del servicio

---

## Patrón: Facade — CrowdfundingFacade

### Problema Original

El controller necesitaba coordinar `ProyectoService` e `InversionService` para operaciones que involucran ambos, acoplando la capa HTTP con múltiples servicios.

### Antes (❌)

```js
// El controller coordinaba dos servicios directamente
const proyecto = await proyectoService.buscarPorId(id);
const porcentaje = (monto / proyecto.metaFinanciacion) * 100;
const retorno = calcularRetorno(proyecto.tipo, monto, porcentaje);
```

### Después (✅)

```js
// El controller llama a un solo método
const estimacion = await this.#facade.estimarRetorno(proyectoId, monto);
```

### Principio SOLID Reforzado

SRP: el controller solo maneja HTTP. La coordinación entre servicios es responsabilidad de la Facade.

### Diagrama

La Facade conecta `ProyectoService` + `Strategy` en una sola operación expuesta al controller.

### Beneficios Obtenidos

- El controller queda simple
- La lógica de coordinación está en un solo lugar reutilizable

---

## Cómo cooperan los patrones

```
HTTP Request
    │
    ▼
Controller
    │ usa Facade para operaciones compuestas
    ▼
CrowdfundingFacade ──── Strategy (calcularRetorno)
    │
    ▼
ProyectoService / InversionService
    │ usa Factory para crear entidades
    │ emite eventos al EventBus (Observer)
    ▼
RepositorioConLog (Decorator)
    │ delega al repositorio real
    │ registra en Logger (Singleton)
    ▼
ProyectoRepository / InversionRepository
```
