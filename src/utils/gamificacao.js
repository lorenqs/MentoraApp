// XP e nível (seção 9.1 do plano).
// O XP não é salvo: é sempre calculado a partir das metas concluídas, assim nunca fica inconsistente.

const XP_POR_NIVEL = 100;

const TITULOS = ['Calouro 🎒', 'Aprendiz 📘', 'Estudante dedicado 📚', 'Mestre do foco 🧠'];

// XP ganho por uma meta: 10 fixos + 1 a cada 5 minutos estudados
export function calcularXpDaMeta(meta) {
  return 10 + Math.floor(meta.duracaoMin / 5);
}

// Soma o XP de todas as metas concluídas
export function calcularXp(metas) {
  let total = 0;
  metas.forEach((meta) => {
    if (meta.concluida) {
      total = total + calcularXpDaMeta(meta);
    }
  });
  return total;
}

// Nível começa em 1 e sobe a cada 100 XP
export function calcularNivel(xp) {
  return Math.floor(xp / XP_POR_NIVEL) + 1;
}

// Quanto XP já foi acumulado dentro do nível atual (0 a 99)
export function calcularXpNoNivel(xp) {
  return xp % XP_POR_NIVEL;
}

// Quanto falta para o próximo nível
export function calcularXpQueFalta(xp) {
  return XP_POR_NIVEL - calcularXpNoNivel(xp);
}

// Título exibido para cada nível; do nível 5 em diante é sempre "Lenda dos estudos"
export function tituloDoNivel(nivel) {
  if (nivel <= TITULOS.length) {
    return TITULOS[nivel - 1];
  }
  return 'Lenda dos estudos 🏆';
}
