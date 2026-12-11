// Perguntas do questionário do Mentor (seção 8.1 do plano).
// "chave" é o nome do campo salvo no perfil; "valor" é o que vai para o cálculo.

export const perguntas = [
  {
    chave: 'objetivo',
    texto: 'Qual é o seu principal objetivo com os estudos?',
    opcoes: [
      { valor: 'escola', rotulo: 'Acompanhar a escola', emoji: '🏫' },
      { valor: 'vestibular', rotulo: 'Vestibular/ENEM', emoji: '🎓' },
      { valor: 'concurso', rotulo: 'Concurso', emoji: '📋' },
      { valor: 'aprender', rotulo: 'Aprender algo novo', emoji: '💡' },
    ],
  },
  {
    chave: 'horasLivres',
    texto: 'Quantas horas livres você tem por dia, fora escola e trabalho?',
    opcoes: [
      { valor: 'ate2', rotulo: 'Até 2 h', emoji: '🕐' },
      { valor: '2a4', rotulo: '2 a 4 h', emoji: '🕑' },
      { valor: '4a6', rotulo: '4 a 6 h', emoji: '🕓' },
      { valor: 'mais6', rotulo: 'Mais de 6 h', emoji: '🕕' },
    ],
  },
  {
    chave: 'trabalha',
    texto: 'Você trabalha ou faz estágio?',
    opcoes: [
      { valor: true, rotulo: 'Sim', emoji: '💼' },
      { valor: false, rotulo: 'Não', emoji: '🏠' },
    ],
  },
  {
    chave: 'diasSemana',
    texto: 'Quantos dias por semana você pode estudar?',
    opcoes: [
      { valor: 3, rotulo: '3 dias', emoji: '📅' },
      { valor: 4, rotulo: '4 dias', emoji: '📅' },
      { valor: 5, rotulo: '5 dias', emoji: '📅' },
      { valor: 6, rotulo: '6 dias', emoji: '📅' },
      { valor: 7, rotulo: '7 dias', emoji: '📅' },
    ],
  },
  {
    chave: 'dificuldade',
    texto: 'Como você avalia sua dificuldade nas matérias?',
    opcoes: [
      { valor: 'baixa', rotulo: 'Baixa', emoji: '😎' },
      { valor: 'media', rotulo: 'Média', emoji: '🙂' },
      { valor: 'alta', rotulo: 'Alta', emoji: '😰' },
    ],
  },
  {
    chave: 'prazo',
    texto: 'Quanto tempo falta para sua prova ou objetivo?',
    opcoes: [
      { valor: 'menos1mes', rotulo: 'Menos de 1 mês', emoji: '🔥' },
      { valor: '1a3meses', rotulo: '1 a 3 meses', emoji: '⏳' },
      { valor: '3a6meses', rotulo: '3 a 6 meses', emoji: '🗓️' },
      { valor: 'semPrazo', rotulo: 'Sem prazo definido', emoji: '🌱' },
    ],
  },
  {
    chave: 'focoMin',
    texto: 'Por quanto tempo você consegue manter o foco sem pausa?',
    opcoes: [
      { valor: 15, rotulo: '15 minutos', emoji: '⚡' },
      { valor: 25, rotulo: '25 minutos', emoji: '🍅' },
      { valor: 45, rotulo: '45 minutos', emoji: '🎯' },
      { valor: 60, rotulo: '60 minutos', emoji: '🧠' },
    ],
  },
];
