// Barra de progresso horizontal feita só com View (sem biblioteca de gráficos).
import { StyleSheet, View } from 'react-native';
import { useEstudos } from '../context/EstudosContext';
import { raios } from '../constants/tema';

export default function BarraProgresso({ porcentagem, cor, corTrilho, altura = 10 }) {
  const { cores } = useEstudos();

  // Garante que a largura fique entre 0% e 100%
  let largura = porcentagem;
  if (largura > 100) {
    largura = 100;
  }
  if (largura < 0) {
    largura = 0;
  }

  return (
    <View style={[estilos.trilho, { height: altura, backgroundColor: corTrilho || cores.borda }]}>
      <View style={[estilos.preenchimento, { width: largura + '%', backgroundColor: cor || cores.sucesso }]} />
    </View>
  );
}

const estilos = StyleSheet.create({
  trilho: {
    width: '100%',
    borderRadius: raios.pilula,
    overflow: 'hidden',
  },
  preenchimento: {
    height: '100%',
    borderRadius: raios.pilula,
  },
});
