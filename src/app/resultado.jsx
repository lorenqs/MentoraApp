// Tela Resultado: mostra a recomendação calculada a partir do questionário.
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Card from '../components/Card';
import BotaoPrimario from '../components/BotaoPrimario';
import EstadoVazio from '../components/EstadoVazio';
import { useEstudos } from '../context/EstudosContext';
import { espacos, raios, tipografia } from '../constants/tema';
import { formatarHoras } from '../utils/calcularHoras';

export default function TelaResultado() {
  const { recomendacao, cores } = useEstudos();

  // Caso a tela seja aberta sem ter respondido o questionário
  if (!recomendacao) {
    return (
      <View style={[estilos.tela, { backgroundColor: cores.fundo }]}>
        <EstadoVazio
          emoji="🧭"
          titulo="Ainda não há recomendação"
          texto="Responda ao questionário do Mentor para ver quanto estudar por dia."
          tituloBotao="Ir para o questionário"
          aoPressionar={() => router.navigate('/mentor')}
        />
      </View>
    );
  }

  // Cor do texto da intensidade: verde (leve), azul (moderada) ou amarelo (intensa)
  let corIntensidade = cores.sucesso;
  if (recomendacao.intensidade === 'Moderada') {
    corIntensidade = cores.primaria;
  } else if (recomendacao.intensidade === 'Intensa') {
    corIntensidade = cores.destaque;
  }

  return (
    <ScrollView style={{ backgroundColor: cores.fundo }} contentContainerStyle={estilos.conteudo}>
      <View style={estilos.topo}>
        <Text style={estilos.emoji}>🎯</Text>
        <Text style={[estilos.rotulo, { color: cores.secundaria }]}>Sua recomendação</Text>
        <View style={estilos.linhaValor}>
          <Text style={[estilos.valor, { color: cores.texto }]}>{formatarHoras(recomendacao.horasDia)}</Text>
          <Text style={[estilos.porDia, { color: cores.textoSuave }]}>por dia</Text>
        </View>
      </View>

      <View style={estilos.indicadores}>
        <Indicador valor={formatarHoras(recomendacao.horasSemana)} legenda="por semana" cor={cores.primaria} />
        <Indicador valor={recomendacao.blocos + ' blocos'} legenda={'de ' + recomendacao.focoMin + ' min'} cor={cores.secundaria} />
        <Indicador valor={recomendacao.intensidade} legenda="intensidade" cor={corIntensidade} />
      </View>

      <Card estilo={estilos.secao}>
        <Text style={[estilos.subtitulo, { color: cores.texto }]}>Por que este valor</Text>
        {recomendacao.justificativas.map((frase) => (
          <View key={frase} style={estilos.justificativa}>
            <View style={[estilos.iconeCheck, { backgroundColor: cores.secundariaSuave }]}>
              <Ionicons name="checkmark" size={14} color={cores.secundaria} />
            </View>
            <Text style={[estilos.textoJustificativa, { color: cores.texto }]}>{frase}</Text>
          </View>
        ))}
      </Card>

      {recomendacao.limitadoPeloTempo ? (
        <View style={[estilos.aviso, { backgroundColor: cores.avisoFundo, borderColor: cores.avisoBorda }]}>
          <Ionicons name="warning-outline" size={22} color={cores.destaque} />
          <Text style={[estilos.textoAviso, { color: cores.avisoTexto }]}>
            {'Limitamos a recomendação a ' + formatarHoras(recomendacao.horasDia) +
              ' por dia para preservar seu descanso: no máximo 60% do seu tempo livre.'}
          </Text>
        </View>
      ) : null}

      <BotaoPrimario titulo="Criar minhas metas" aoPressionar={() => router.navigate('/metas')} estilo={estilos.secao} />
      <BotaoPrimario
        titulo="Refazer questionário"
        tipo="secundario"
        aoPressionar={() => router.navigate('/mentor')}
        estilo={estilos.botaoSecundario}
      />
    </ScrollView>
  );
}

// Pequeno card com um número e uma legenda
function Indicador({ valor, legenda, cor }) {
  const { cores } = useEstudos();
  return (
    <Card estilo={estilos.indicador}>
      <Text style={[estilos.valorIndicador, { color: cor }]}>{valor}</Text>
      <Text style={[estilos.legenda, { color: cores.textoSuave }]}>{legenda}</Text>
    </Card>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, justifyContent: 'center' },
  conteudo: { padding: espacos.lg, paddingBottom: espacos.xxl },
  topo: { alignItems: 'center' },
  emoji: { fontSize: 40, lineHeight: 48 },
  rotulo: { ...tipografia.rotulo, marginTop: espacos.xs },
  linhaValor: { flexDirection: 'row', alignItems: 'baseline', marginTop: espacos.xs },
  valor: { ...tipografia.display },
  porDia: { ...tipografia.corpo, marginLeft: espacos.sm },
  indicadores: { flexDirection: 'row', gap: espacos.md, marginTop: espacos.xl },
  indicador: { flex: 1, alignItems: 'center', paddingHorizontal: espacos.sm },
  valorIndicador: { ...tipografia.subtitulo, textAlign: 'center' },
  legenda: { ...tipografia.legenda, marginTop: 2, textAlign: 'center' },
  secao: { marginTop: espacos.xl },
  subtitulo: { ...tipografia.subtitulo, marginBottom: espacos.sm },
  justificativa: { flexDirection: 'row', alignItems: 'flex-start', marginTop: espacos.md },
  iconeCheck: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: espacos.md,
    marginTop: 1,
  },
  textoJustificativa: { ...tipografia.corpo, flex: 1 },
  aviso: {
    flexDirection: 'row',
    gap: espacos.md,
    borderWidth: 1,
    borderRadius: raios.lg,
    padding: espacos.lg,
    marginTop: espacos.xl,
  },
  textoAviso: { ...tipografia.legenda, flex: 1, fontSize: 14, lineHeight: 20 },
  botaoSecundario: { marginTop: espacos.md },
});
