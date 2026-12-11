// Tela Início: painel do dia com a meta de hoje, progresso, contadores e próximas missões.
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import Card from '../../components/Card';
import BarraProgresso from '../../components/BarraProgresso';
import BotaoPrimario from '../../components/BotaoPrimario';
import ContadorCard from '../../components/ContadorCard';
import { useEstudos } from '../../context/EstudosContext';
import { buscarMateria } from '../../constants/materias';
import { espacos, raios, tipografia } from '../../constants/tema';
import { formatarHoras } from '../../utils/calcularHoras';
import { obterDataDeHoje } from '../../utils/datas';
import { calcularNivel, calcularXp } from '../../utils/gamificacao';
import { obterMensagemDoDia, obterSaudacao } from '../../utils/mensagens';

// Soma os minutos das metas concluídas hoje
function calcularMinutosDeHoje(metas) {
  const hoje = obterDataDeHoje();
  let minutos = 0;
  metas.forEach((meta) => {
    if (meta.concluida && meta.concluidaEm === hoje) {
      minutos = minutos + meta.duracaoMin;
    }
  });
  return minutos;
}

export default function TelaInicio() {
  const { metas, recomendacao, perfil, cores } = useEstudos();

  const pendentes = metas.filter((meta) => !meta.concluida);
  const concluidas = metas.filter((meta) => meta.concluida);
  const xp = calcularXp(metas);
  const minutosHoje = calcularMinutosDeHoje(metas);

  // Progresso do dia: minutos estudados hoje ÷ minutos recomendados (no máximo 100%)
  let minutosMeta = 0;
  let porcentagem = 0;
  if (recomendacao) {
    minutosMeta = recomendacao.horasDia * 60;
    porcentagem = Math.min(100, Math.round((minutosHoje / minutosMeta) * 100));
  }

  const mensagem = obterMensagemDoDia(metas.length, porcentagem);
  const saudacao = obterSaudacao(new Date().getHours());

  return (
    <SafeAreaView style={[estilos.tela, { backgroundColor: cores.fundo }]} edges={['top']}>
      <ScrollView contentContainerStyle={estilos.conteudo}>
        <Text style={[estilos.saudacao, { color: cores.textoSuave }]}>{saudacao}</Text>
        <Text style={[estilos.titulo, { color: cores.texto }]}>{mensagem}</Text>

        {recomendacao ? (
          <View style={[estilos.cardDestaque, { backgroundColor: cores.secundaria }]}>
            <Text style={estilos.rotuloDestaque}>Meta de hoje</Text>
            <Text style={estilos.valorDestaque}>{formatarHoras(recomendacao.horasDia)}</Text>
            <BarraProgresso porcentagem={porcentagem} corTrilho="rgba(255,255,255,0.25)" />
            <View style={estilos.linhaProgresso}>
              <Text style={estilos.textoDestaque}>{minutosHoje + ' de ' + minutosMeta + ' min'}</Text>
              <Text style={estilos.textoDestaque}>{porcentagem + '%'}</Text>
            </View>
          </View>
        ) : (
          <View style={[estilos.cardDestaque, { backgroundColor: cores.secundaria }]}>
            <Text style={estilos.rotuloDestaque}>Comece por aqui</Text>
            <Text style={estilos.tituloConvite}>Descubra quanto estudar por dia 🧭</Text>
            <Text style={estilos.textoDestaque}>
              Responda 7 perguntas rápidas e o Mentor monta uma recomendação para a sua rotina.
            </Text>
            <Pressable
              onPress={() => router.navigate('/mentor')}
              style={({ pressed }) => [estilos.botaoConvite, pressed && { opacity: 0.85 }]}
            >
              <Text style={[estilos.textoBotaoConvite, { color: cores.secundaria }]}>Fazer questionário</Text>
            </Pressable>
          </View>
        )}

        <View style={estilos.contadores}>
          <ContadorCard numero={concluidas.length} legenda="✅ Missões cumpridas" cor={cores.sucesso} />
          <ContadorCard numero={pendentes.length} legenda="⏳ Missões na fila" cor={cores.primaria} />
          <ContadorCard numero={xp} legenda={'⭐ XP · Nível ' + calcularNivel(xp)} cor={cores.destaque} />
        </View>

        <Card estilo={estilos.secao}>
          <View style={estilos.cabecalhoCard}>
            <Text style={[estilos.subtitulo, { color: cores.texto }]}>Próximas missões</Text>
            <Pressable onPress={() => router.navigate('/metas')} hitSlop={10}>
              <Text style={[estilos.link, { color: cores.primaria }]}>Ver metas</Text>
            </Pressable>
          </View>
          <ListaProximas pendentes={pendentes} />
        </Card>

        {perfil ? (
          <BotaoPrimario
            titulo="Refazer questionário"
            tipo="secundario"
            aoPressionar={() => router.navigate('/mentor')}
            estilo={estilos.secao}
          />
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

// Mostra até 3 metas pendentes, ou um aviso quando não houver nenhuma
function ListaProximas({ pendentes }) {
  const { cores } = useEstudos();

  if (pendentes.length === 0) {
    return (
      <Text style={[estilos.vazio, { color: cores.textoSuave }]}>
        Nenhuma missão na fila. Que tal criar uma na aba Metas? ✍️
      </Text>
    );
  }

  return pendentes.slice(0, 3).map((meta) => {
    const materia = buscarMateria(meta.materia);
    return (
      <View key={meta.id} style={estilos.item}>
        <View style={[estilos.ponto, { backgroundColor: cores.primaria }]} />
        <View style={estilos.itemTextos}>
          <Text style={[estilos.itemTitulo, { color: cores.texto }]}>{meta.titulo}</Text>
          <Text style={[estilos.itemInfo, { color: cores.textoSuave }]}>
            {materia.emoji + ' ' + materia.nome + ' · ' + meta.duracaoMin + ' min'}
          </Text>
        </View>
      </View>
    );
  });
}

const estilos = StyleSheet.create({
  tela: { flex: 1 },
  conteudo: { padding: espacos.lg, paddingBottom: espacos.xxl },
  saudacao: { ...tipografia.legenda },
  titulo: { ...tipografia.titulo, marginTop: espacos.xs },
  cardDestaque: {
    borderRadius: raios.lg,
    padding: espacos.xl,
    marginTop: espacos.xl,
  },
  rotuloDestaque: { ...tipografia.rotulo, color: 'rgba(255,255,255,0.85)' },
  valorDestaque: { ...tipografia.display, color: '#FFFFFF', marginTop: espacos.sm, marginBottom: espacos.md },
  linhaProgresso: { flexDirection: 'row', justifyContent: 'space-between', marginTop: espacos.sm },
  textoDestaque: { ...tipografia.legenda, color: 'rgba(255,255,255,0.9)' },
  tituloConvite: { ...tipografia.subtitulo, color: '#FFFFFF', marginTop: espacos.sm, marginBottom: espacos.xs },
  botaoConvite: {
    backgroundColor: '#FFFFFF',
    height: 48,
    borderRadius: raios.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: espacos.lg,
  },
  textoBotaoConvite: { ...tipografia.corpoForte },
  contadores: { flexDirection: 'row', gap: espacos.md, marginTop: espacos.xl },
  secao: { marginTop: espacos.xl },
  cabecalhoCard: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: espacos.sm },
  subtitulo: { ...tipografia.subtitulo },
  link: { ...tipografia.corpoForte },
  vazio: { ...tipografia.corpo, paddingVertical: espacos.sm },
  item: { flexDirection: 'row', alignItems: 'center', paddingVertical: espacos.sm },
  ponto: { width: 10, height: 10, borderRadius: 5, marginRight: espacos.md },
  itemTextos: { flex: 1 },
  itemTitulo: { ...tipografia.corpoForte },
  itemInfo: { ...tipografia.legenda, marginTop: 2 },
});
