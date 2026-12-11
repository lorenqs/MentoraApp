import { calcularHoras, formatarHoras } from './calcularHoras';

// Casos A, B, C e D da seção 8.4 do plano
describe('calcularHoras', () => {
  test('caso A: vestibular limitado pelo tempo livre', () => {
    const resultado = calcularHoras({
      objetivo: 'vestibular', horasLivres: '4a6', trabalha: false, diasSemana: 6,
      dificuldade: 'alta', prazo: '1a3meses', focoMin: 25,
    });
    expect(resultado.horasDia).toBe(3);
    expect(resultado.horasSemana).toBe(18);
    expect(resultado.blocos).toBe(8);
    expect(resultado.focoMin).toBe(25);
    expect(resultado.intensidade).toBe('Intensa');
    expect(resultado.limitadoPeloTempo).toBe(true);
    expect(resultado.justificativas.length).toBeGreaterThan(0);
  });

  test('caso B: escola, trabalha, sem prazo', () => {
    const resultado = calcularHoras({
      objetivo: 'escola', horasLivres: '2a4', trabalha: true, diasSemana: 5,
      dificuldade: 'baixa', prazo: 'semPrazo', focoMin: 45,
    });
    expect(resultado.horasDia).toBe(1);
    expect(resultado.horasSemana).toBe(5);
    expect(resultado.blocos).toBe(2);
    expect(resultado.intensidade).toBe('Leve');
    expect(resultado.limitadoPeloTempo).toBe(false);
  });

  test('caso C: concurso com pouco tempo livre fica no mínimo de 30 min', () => {
    const resultado = calcularHoras({
      objetivo: 'concurso', horasLivres: 'ate2', trabalha: true, diasSemana: 7,
      dificuldade: 'media', prazo: 'menos1mes', focoMin: 25,
    });
    expect(resultado.horasDia).toBe(0.5);
    expect(resultado.horasSemana).toBe(3.5);
    expect(resultado.blocos).toBe(2);
    expect(resultado.intensidade).toBe('Leve');
    expect(resultado.limitadoPeloTempo).toBe(true);
  });

  test('caso D: aprender algo novo em 3 dias', () => {
    const resultado = calcularHoras({
      objetivo: 'aprender', horasLivres: 'mais6', trabalha: false, diasSemana: 3,
      dificuldade: 'media', prazo: '3a6meses', focoMin: 60,
    });
    expect(resultado.horasDia).toBe(1.5);
    expect(resultado.horasSemana).toBe(4.5);
    expect(resultado.blocos).toBe(2);
    expect(resultado.intensidade).toBe('Leve');
    expect(resultado.limitadoPeloTempo).toBe(false);
  });
});

describe('formatarHoras', () => {
  test('converte horas decimais em texto', () => {
    expect(formatarHoras(0.5)).toBe('30 min');
    expect(formatarHoras(1)).toBe('1 h');
    expect(formatarHoras(1.5)).toBe('1 h 30 min');
    expect(formatarHoras(3)).toBe('3 h');
  });
});
