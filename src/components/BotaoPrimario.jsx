// Botão padrão do app. Tipos: "primario" (azul), "secundario" (contorno) e "perigo" (contorno vermelho).
import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';
import { useEstudos } from '../context/EstudosContext';
import { raios, tipografia, espacos } from '../constants/tema';

export default function BotaoPrimario({ titulo, aoPressionar, tipo = 'primario', desabilitado, carregando, estilo }) {
  const { cores } = useEstudos();

  let corFundo = cores.primaria;
  let corBorda = cores.primaria;
  let corTexto = cores.branco;
  if (tipo === 'secundario') {
    corFundo = 'transparent';
    corTexto = cores.primaria;
  } else if (tipo === 'perigo') {
    corFundo = 'transparent';
    corBorda = cores.perigo;
    corTexto = cores.perigo;
  }

  return (
    <Pressable
      onPress={aoPressionar}
      disabled={desabilitado || carregando}
      accessibilityRole="button"
      style={({ pressed }) => [
        estilos.botao,
        { backgroundColor: corFundo, borderColor: corBorda },
        pressed && estilos.pressionado,
        desabilitado && estilos.desabilitado,
        estilo,
      ]}
    >
      {carregando ? (
        <ActivityIndicator color={corTexto} />
      ) : (
        <Text style={[estilos.texto, { color: corTexto }]}>{titulo}</Text>
      )}
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  botao: {
    height: 52,
    borderRadius: raios.md,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: espacos.lg,
  },
  texto: {
    ...tipografia.corpoForte,
  },
  pressionado: {
    opacity: 0.85,
  },
  desabilitado: {
    opacity: 0.4,
  },
});
