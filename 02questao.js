
function verificarIdade(nome, idade) {
  if (idade >= 18) {
    return `${nome}  ${idade} Maior de Idade`;
  } else {
    return `${nome}  ${idade} Menor de Idade`;
  }
}

console.log(verificarIdade("Amanda", 17));