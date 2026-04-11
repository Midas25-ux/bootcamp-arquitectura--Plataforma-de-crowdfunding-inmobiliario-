## Diagrama Observer — Eventos del Sistema

```mermaid
classDiagram
  class EventBus {
    -handlers Map
    +on(evento, handler)
    +emit(evento, datos)
  }
  class ProyectoService {
    +aprobar(id)
  }
  class InversionService {
    +invertir(datos)
    +cancelar(id)
  }
  class AuditoriaObserver {
    +handle(datos)
  }

  ProyectoService --> EventBus : emit proyecto.aprobado
  ProyectoService --> EventBus : emit proyecto.financiado
  InversionService --> EventBus : emit inversion.registrada
  InversionService --> EventBus : emit inversion.cancelada
  EventBus --> AuditoriaObserver : notifica via logger
```
