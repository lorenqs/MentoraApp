// Mensagem amigável para quando ainda não há dados na tela.
import { StyleSheet, Text, View } from 'react-native';
import BotaoPrimario from './BotaoPrimario';
import { useEstudos } from '../context/EstudosContext';
import { espacos, tipografia } from '../constants/tema';

export default function EstadoVazio({ emoji, titulo, texto, tituloBotao, aoPressionar }) {
  const { cores } = useEstudos();

  return (
    <View style={estilos.container}>
      <Text style={estilos.emoji}>{emoji}</Text>
      <Text style={[estilos.titulo, { color: cores.texto }]}>{titulo}</Text>
      <Text style={[estilos.texto, { color: cores.textoSuave }]}>{texto}</Text>
      {tituloBotao ? (
        <BotaoPrimario titulo={tituloBotao} aoPressionar={aoPressionar} estilo={estilos.botao} />
      ) : null}
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: espacos.xl,
    paddingHorizontal: espacos.lg,
  },
  emoji: {
    fontSize: 48,
    lineHeight: 58,
  },
  titulo: {
    ...tipografia.subtitulo,
    marginTop: espacos.md,
    textAlign: 'center',
  },
  texto: {
    ...tipografia.corpo,
    marginTop: espacos.xs,
    textAlign: 'center',
  },
  botao: {
    marginTop: espacos.lg,
    alignSelf: 'stretch',
  },
});
