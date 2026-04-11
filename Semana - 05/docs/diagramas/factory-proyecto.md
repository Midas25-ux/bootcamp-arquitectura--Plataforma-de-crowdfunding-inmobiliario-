## Diagrama Factory — Creación de Proyectos e Inversiones

```mermaid
classDiagram
  class ProyectoFactory {
    +crear(datos) Proyecto
  }
  class InversionFactory {
    +crear(datos) Inversion
  }
  class Proyecto {
    -id
    -promotorId
    -titulo
    -metaFinanciacion
    -tipo
    +aprobar()
    +recibirAporte(monto)
  }
  class Inversion {
    -id
    -inversorId
    -proyectoId
    -monto
    -porcentajeParticipacion
    +cancelar()
  }
  class ProyectoService {
    +crear(datos)
  }
  class InversionService {
    +invertir(datos)
  }

  ProyectoService --> ProyectoFactory : delega creación
  InversionService --> InversionFactory : delega creación
  ProyectoFactory --> Proyecto : instancia
  InversionFactory --> Inversion : instancia
```
