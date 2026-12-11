// Funções de data usadas para saber o que foi estudado "hoje".

// Completa com zero à esquerda: 3 -> "03"
function doisDigitos(numero) {
  if (numero < 10) {
    return '0' + numero;
  }
  return String(numero);
}

// Devolve a data de hoje no formato AAAA-MM-DD (horário local do aparelho)
export function obterDataDeHoje() {
  const agora = new Date();
  return agora.getFullYear() + '-' + doisDigitos(agora.getMonth() + 1) + '-' + doisDigitos(agora.getDate());
}
