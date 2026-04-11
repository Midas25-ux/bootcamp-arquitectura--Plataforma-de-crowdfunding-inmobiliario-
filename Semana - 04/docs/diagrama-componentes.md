## Diagrama de Componentes — Crowdfunding Inmobiliario API

```mermaid
graph TD
  subgraph Cliente
    HTTP[Cliente HTTP / Swagger UI]
  end

  subgraph API["API Layer (Express)"]
    PR[proyecto.routes.js]
    IR[inversion.routes.js]
    PC[ProyectoController]
    IC[InversionController]
    EH[error-handler.js]
    HR[http-response.js]
  end

  subgraph Services["Service Layer"]
    PS[ProyectoService]
    IS[InversionService]
  end

  subgraph Domain["Domain"]
    PE[Proyecto]
    IE[Inversion]
    AE[ApiError]
  end

  subgraph Repositories["Repository Layer"]
    PREPO[ProyectoRepository]
    IREPO[InversionRepository]
  end

  HTTP --> PR
  HTTP --> IR
  PR --> PC
  IR --> IC
  PC --> PS
  IC --> IS
  PS --> PE
  PS --> PREPO
  IS --> IE
  IS --> IREPO
  IS --> PREPO
  PC --> HR
  IC --> HR
  PC --> EH
  IC --> EH
  PS --> AE
  IS --> AE
```
