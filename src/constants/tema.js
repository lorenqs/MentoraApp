// Tokens de espaçamento, raios, sombra e tipografia (seções 10.3 e 10.4 do plano).

// Escala de espaçamento em múltiplos de 4: tudo no app usa estes valores
export const espacos = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 };

// Cantos arredondados
export const raios = { sm: 8, md: 12, lg: 16, pilula: 999 };

// Sombra leve dos cards (iOS usa shadow*, Android usa elevation)
export const sombra = {
  shadowColor: '#0F172A',
  shadowOpacity: 0.06,
  shadowRadius: 12,
  shadowOffset: { width: 0, height: 4 },
  elevation: 2,
};

// Nomes das fontes Inter carregadas no app/_layout.jsx
export const fontes = {
  regular: 'Inter_400Regular',
  medio: 'Inter_500Medium',
  semiNegrito: 'Inter_600SemiBold',
  negrito: 'Inter_700Bold',
};

// Escala tipográfica: cada estilo já tem fonte, tamanho e altura de linha
export const tipografia = {
  display: { fontFamily: fontes.negrito, fontSize: 40, lineHeight: 48 },
  titulo: { fontFamily: fontes.negrito, fontSize: 26, lineHeight: 32 },
  subtitulo: { fontFamily: fontes.semiNegrito, fontSize: 18, lineHeight: 24 },
  corpo: { fontFamily: fontes.regular, fontSize: 16, lineHeight: 24 },
  corpoForte: { fontFamily: fontes.medio, fontSize: 16, lineHeight: 24 },
  legenda: { fontFamily: fontes.medio, fontSize: 13, lineHeight: 18 },
  rotulo: {
    fontFamily: fontes.semiNegrito,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },
};
