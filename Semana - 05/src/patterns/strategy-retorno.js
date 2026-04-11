class RetornoArriendo {
  calcular(monto, porcentajeParticipacion) {
    // Arriendo: retorno fijo del 8% anual sobre el monto invertido
    const retornoAnual = monto * 0.08;
    return (retornoAnual * porcentajeParticipacion) / 100;
  }
}

class RetornoVenta {
  calcular(monto, porcentajeParticipacion) {
    // Venta: retorno del 15% sobre el monto al momento de la venta
    const retornoVenta = monto * 0.15;
    return (retornoVenta * porcentajeParticipacion) / 100;
  }
}

class RetornoPlusvalia {
  calcular(monto, porcentajeParticipacion) {
    // Plusvalía: retorno variable del 12% estimado por valorización
    const retornoPlusvalia = monto * 0.12;
    return (retornoPlusvalia * porcentajeParticipacion) / 100;
  }
}

const estrategias = {
  ARRIENDO: new RetornoArriendo(),
  VENTA:    new RetornoVenta(),
  PLUSVALIA: new RetornoPlusvalia(),
};

export function calcularRetorno(tipo, monto, porcentajeParticipacion) {
  const estrategia = estrategias[tipo];
  if (!estrategia) throw new Error(`Tipo de proyecto sin estrategia de retorno: ${tipo}`);
  return estrategia.calcular(monto, porcentajeParticipacion);
}
