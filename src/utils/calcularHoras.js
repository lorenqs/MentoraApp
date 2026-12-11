// Lógica do Mentor: transforma as respostas do questionário em horas de estudo por dia.
// É uma heurística didática (regra prática): cada resposta aumenta ou reduz a recomendação.
// Seção 8 do plano. Funções puras, cobertas por testes em calcularHoras.test.js.

const HORAS_BASE = { escola: 1.5, aprender: 1.0, vestibular: 3.0, concurso: 4.0 }; // h/dia, referência de 5 dias
const HORAS_LIVRES = { ate2: 1.5, '2a4': 3, '4a6': 5, mais6: 7 }; // valor representativo da faixa
const FATOR_DIFICULDADE = { baixa: 0.9, media: 1.0, alta: 1.2 };
const FATOR_PRAZO = { menos1mes: 1.3, '1a3meses': 1.15, '3a6meses': 1.0, semPrazo: 0.9 };
const FATOR_TRABALHO = 0.8; // quem trabalha tem menos energia disponível
const PERCENTUAL_LIVRE = 0.6; // no máximo 60% do tempo livre vai para estudo (descanso e lazer)
const MAXIMO_DIA = 8; // teto de segurança
const MINIMO_DIA = 0.5; // piso: 30 minutos

const NOMES_OBJETIVO = {
  escola: 'Acompanhar a escola',
  aprender: 'Aprender algo novo',
  vestibular: 'Vestibular/ENEM',
  concurso: 'Concurso',
};

const TEXTO_DIFICULDADE = {
  baixa: 'Dificuldade baixa: recomendação 10% menor.',
  media: 'Dificuldade média: sem ajuste na recomendação.',
  alta: 'Dificuldade alta: recomendação 20% maior.',
};

const TEXTO_PRAZO = {
  menos1mes: 'Prova em menos de 1 mês: mais 30% de urgência.',
  '1a3meses': 'Prova em 1 a 3 meses: mais 15% de urgência.',
  '3a6meses': 'Prova em 3 a 6 meses: ritmo normal.',
  semPrazo: 'Sem prazo definido: ritmo 10% mais leve.',
};

// Arredonda para o múltiplo de 0,5 mais próximo (ex.: 3,45 -> 3,5)
function arredondarMeiaHora(valor) {
  return Math.round(valor * 2) / 2;
}

// Arredonda para baixo, em múltiplos de 0,5 (ex.: 1,8 -> 1,5)
function arredondarMeiaHoraParaBaixo(valor) {
  return Math.floor(valor * 2) / 2;
}

// Calcula o limite diário: 60% do tempo livre, nunca abaixo de 30 min
export function calcularLimiteDiario(horasLivres) {
  let limite = arredondarMeiaHoraParaBaixo(HORAS_LIVRES[horasLivres] * PERCENTUAL_LIVRE);
  if (limite < MINIMO_DIA) {
    limite = MINIMO_DIA;
  }
  return limite;
}

// Define a intensidade da rotina a partir das horas por dia
export function definirIntensidade(horasDia) {
  if (horasDia <= 1.5) {
    return 'Leve';
  } else if (horasDia <= 2.5) {
    return 'Moderada';
  }
  return 'Intensa';
}

// Monta as frases que explicam ao estudante de onde veio o número
function montarJustificativas(perfil) {
  const lista = [];
  lista.push(
    'Objetivo ' + NOMES_OBJETIVO[perfil.objetivo] + ': base de ' +
      formatarHoras(HORAS_BASE[perfil.objetivo]) + ' por dia.'
  );
  lista.push(TEXTO_DIFICULDADE[perfil.dificuldade]);
  lista.push(TEXTO_PRAZO[perfil.prazo]);
  if (perfil.trabalha) {
    lista.push('Você trabalha ou faz estágio: recomendação 20% menor para poupar energia.');
  }
  lista.push(perfil.diasSemana + ' dias de estudo por semana: horas redistribuídas.');
  lista.push('Foco de ' + perfil.focoMin + ' min: estudo dividido em blocos (Pomodoro).');
  return lista;
}

// Função principal: recebe o perfil e devolve a recomendação completa
export function calcularHoras(perfil) {
  // Passos 1 a 3: base ajustada pelos fatores
  let horas = HORAS_BASE[perfil.objetivo];
  horas = horas * FATOR_DIFICULDADE[perfil.dificuldade] * FATOR_PRAZO[perfil.prazo];
  if (perfil.trabalha) {
    horas = horas * FATOR_TRABALHO;
  }

  // Passos 4 a 6: a base vale para 5 dias; redistribui pelos dias escolhidos
  const semanalBase = horas * 5;
  let horasDia = arredondarMeiaHora(semanalBase / perfil.diasSemana);

  // Passos 7 e 8: protege o descanso limitando ao tempo livre
  const limite = calcularLimiteDiario(perfil.horasLivres);
  let limitadoPeloTempo = false;
  if (horasDia > limite) {
    horasDia = limite;
    limitadoPeloTempo = true;
  }

  // Passo 9: piso e teto de segurança
  horasDia = Math.min(Math.max(horasDia, MINIMO_DIA), MAXIMO_DIA);

  return {
    horasDia: horasDia,
    horasSemana: horasDia * perfil.diasSemana,
    blocos: Math.ceil((horasDia * 60) / perfil.focoMin),
    focoMin: perfil.focoMin,
    intensidade: definirIntensidade(horasDia),
    limitadoPeloTempo: limitadoPeloTempo,
    justificativas: montarJustificativas(perfil),
  };
}

// Converte horas decimais em texto amigável: 0.5 -> "30 min", 1.5 -> "1 h 30 min", 3 -> "3 h"
export function formatarHoras(horas) {
  const totalMinutos = Math.round(horas * 60);
  const horasInteiras = Math.floor(totalMinutos / 60);
  const minutos = totalMinutos % 60;

  if (horasInteiras === 0) {
    return minutos + ' min';
  }
  if (minutos === 0) {
    return horasInteiras + ' h';
  }
  return horasInteiras + ' h ' + minutos + ' min';
}
