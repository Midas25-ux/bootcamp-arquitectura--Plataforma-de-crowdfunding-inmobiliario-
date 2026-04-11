## Diagrama Decorator — Repositorio con Logging

```mermaid
classDiagram
  class ProyectoRepository {
    +save(entity)
    +findById(id)
    +findAll(filtros)
    +delete(id)
  }
  class RepositorioConLog {
    -repo
    -nombre
    +save(entity)
    +findById(id)
    +findAll(filtros)
    +delete(id)
  }
  class Logger {
    +info(mensaje)
    +error(mensaje)
  }
  class ProyectoService {
    -repo
  }

  RepositorioConLog --> ProyectoRepository : envuelve
  RepositorioConLog --> Logger : registra operaciones
  ProyectoService --> RepositorioConLog : usa como repo
```
