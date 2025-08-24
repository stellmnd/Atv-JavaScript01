
function converterTemperatura(dados) {
  let saida = {};

  switch (dados.escala) {
    case "C":
      saida.valor = dados.valor * 1.8 + 32;
      saida.escala = "F";
      break;

    case "F":
      saida.valor = (dados.valor - 32) / 1.8;
      saida.escala = "C";
      break;

    default:
      return "Erro: escala inválida. Utilize 'C' (Celsius) ou 'F' (Fahrenheit).";
  }

  return saida;
}

console.log(converterTemperatura({ valor: 20, escala: "C" }));
