// Mensagens dinâmicas do painel e de comemoração (seção 9.3 do plano).

const COMEMORACOES = [
  'Seu cérebro agradece 🧠',
  'Missão cumprida! 🚀',
  'Mandou bem! 💪',
  'Mais um passo rumo ao objetivo ✨',
  'Foco total! 🎯',
];

// Saudação de acordo com a hora do dia
export function obterSaudacao(hora) {
  if (hora < 12) {
    return 'Bom dia 👋';
  } else if (hora < 18) {
    return 'Boa tarde 👋';
  }
  return 'Boa noite 👋';
}

// Mensagem principal da tela Início, de acordo com o progresso do dia (0 a 100)
export function obterMensagemDoDia(totalDeMetas, porcentagem) {
  if (totalDeMetas === 0) {
    return 'Bora planejar sua primeira missão de estudos! 🚀';
  }
  if (porcentagem >= 100) {
    return 'Meta diária batida! Hora de descansar. 🏆';
  }
  if (porcentagem > 0) {
    return 'Mais uma etapa concluída! Continue assim. ✨';
  }
  return 'Um bloco de foco por vez. Você consegue! 💪';
}

// Sorteia uma mensagem curta para quando o aluno conclui uma meta
export function sortearComemoracao() {
  const posicao = Math.floor(Math.random() * COMEMORACOES.length);
  return COMEMORACOES[posicao];
}
