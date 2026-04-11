## Diagrama de Arquitectura — Crowdfunding Inmobiliario

```mermaid
graph TD
  subgraph Adaptadores Primarios
    API[REST API - Express]
    CLI[CLI / index.js]
  end

  subgraph Dominio
    PS[ProyectoService]
    IS[InversionService]
    PE[Proyecto]
    IE[Inversion]
    RE[Retorno]
    RP[Repository - interfaz]
    NS[NotificacionService - interfaz]
  end

  subgraph Adaptadores Secundarios
    MR[MemoryRepository]
    PG[PostgresRepository - futuro]
    NC[NotificacionConsola]
    EM[NotificacionEmail - futuro]
  end

  API --> PS
  API --> IS
  CLI --> PS
  CLI --> IS

  PS --> PE
  PS --> RP
  PS --> NS
  IS --> IE
  IS --> RE
  IS --> RP
  IS --> NS

  RP --> MR
  RP --> PG
  NS --> NC
  NS --> EM
```
