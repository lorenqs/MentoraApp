import { calcularXp, calcularNivel, calcularXpNoNivel, tituloDoNivel } from './gamificacao';

describe('gamificação', () => {
  test('sem metas não há XP e o nível é 1', () => {
    expect(calcularXp([])).toBe(0);
    expect(calcularNivel(0)).toBe(1);
  });

  test('só metas concluídas contam XP', () => {
    const metas = [
      { duracaoMin: 25, concluida: true }, // 10 + 5 = 15
      { duracaoMin: 50, concluida: true }, // 10 + 10 = 20
      { duracaoMin: 60, concluida: false },
    ];
    expect(calcularXp(metas)).toBe(35);
  });

  test('vira de nível a cada 100 XP', () => {
    expect(calcularNivel(99)).toBe(1);
    expect(calcularNivel(100)).toBe(2);
    expect(calcularXpNoNivel(135)).toBe(35);
  });

  test('títulos dos níveis', () => {
    expect(tituloDoNivel(1)).toBe('Calouro 🎒');
    expect(tituloDoNivel(9)).toBe('Lenda dos estudos 🏆');
  });
});
