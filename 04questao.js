
function calculadora(a, b, operacao) {
  let resultado;

  switch (operacao) {
    case "+":
      resultado = a + b;
      break;

    case "-":
      resultado = a - b;
      break;

    case "*":
      resultado = a * b;
      break;

    case "/":
      if (b === 0) {
        return "Não é possível dividir por zero";
      }
      resultado = a / b;
      break;

    default:
      resultado = "Comando inválido.";
  }

  return resultado;
}

console.log(calculadora(10, 5, "+"));
