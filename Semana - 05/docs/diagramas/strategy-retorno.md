## Diagrama Strategy — Cálculo de Retorno por Tipo de Proyecto

```mermaid
classDiagram
  class calcularRetorno {
    +calcular(tipo, monto, porcentaje) number
  }
  class RetornoArriendo {
    +calcular(monto, porcentaje) number
  }
  class RetornoVenta {
    +calcular(monto, porcentaje) number
  }
  class RetornoPlusvalia {
    +calcular(monto, porcentaje) number
  }
  class CrowdfundingFacade {
    +estimarRetorno(proyectoId, monto)
  }

  CrowdfundingFacade --> calcularRetorno : usa
  calcularRetorno --> RetornoArriendo : tipo ARRIENDO
  calcularRetorno --> RetornoVenta : tipo VENTA
  calcularRetorno --> RetornoPlusvalia : tipo PLUSVALIA
```
