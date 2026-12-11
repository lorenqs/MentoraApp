// Tela Progresso: nível e XP, estatísticas, minutos por matéria, tema escuro e apagar dados.
import { Alert, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import BarraProgresso from '../../components/BarraProgresso';
import BotaoPrimario from '../../components/BotaoPrimario';
import Card from '../../components/Card';
import { useEstudos } from '../../context/EstudosContext';
import { materias } from '../../constants/materias';
import { espacos, raios, tipografia } from '../../constants/tema';
import {
  calcularNivel,
  calcularXp,
  calcularXpNoNivel,
  calcularXpQueFalta,
  tituloDoNivel,
} from '../../utils/gamificacao';

// Para cada matéria que tem metas, soma os minutos das metas já concluídas
function calcularMinutosPorMateria(metas) {
  const lista = [];
  materias.forEach((materia) => {
    const metasDaMateria = metas.filter((meta) => meta.materia === materia.chave);
    if (metasDaMateria.length === 0) {
      return;
    }
    let minutos = 0;
    metasDaMateria.forEach((meta) => {
      if (meta.concluida) {
        minutos = minutos + meta.duracaoMin;
      }
    });
    lista.push({ ...materia, minutos: minutos });
  });
  return lista;
}

// Largura da barra em %, tratando o caso em que nada foi estudado ainda
function calcularLargura(minutos, maiorValor) {
  if (maiorValor === 0) {
    return 0;
  }
  return (minutos / maiorValor) * 100;
}

export default function TelaProgresso() {
  const { metas, tema, alterarTema, apagarTudo, cores } = useEstudos();

  const total = metas.length;
  const concluidas = metas.filter((meta) => meta.concluida).length;
  const pendentes = total - concluidas;

  // Evita divisão por zero quando ainda não há metas
  let taxa = 0;
  if (total > 0) {
    taxa = Math.round((concluidas / total) * 100);
  }

  const xp = calcularXp(metas);
  const nivel = calcularNivel(xp);
  const porMateria = calcularMinutosPorMateria(metas);
  // A matéria mais estudada ocupa a barra inteira; as outras são proporcionais a ela
  let maiorValor = 0;
  porMateria.forEach((item) => {
    if (item.minutos > maiorValor) {
      maiorValor = item.minutos;
    }
  });

  function confirmarApagar() {
    Alert.alert('Apagar todos os dados', 'Metas, respostas do questionário e recomendação serão apagadas.', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Apagar', style: 'destructive', onPress: apagarTudo },
    ]);
  }

  return (
    <SafeAreaView style={[estilos.tela, { backgroundColor: cores.fundo }]} edges={['top']}>
      <ScrollView contentContainerStyle={estilos.conteudo}>
        <Text style={[estilos.titulo, { color: cores.texto }]}>Progresso</Text>

        <Card estilo={estilos.secao}>
          <View style={estilos.linhaNivel}>
            <View>
              <Text style={[estilos.rotulo, { color: cores.destaque }]}>{'Nível ' + nivel}</Text>
              <Text style={[estilos.subtitulo, { color: cores.texto }]}>{tituloDoNivel(nivel)}</Text>
            </View>
            <View style={[estilos.seloXp, { backgroundColor: cores.destaqueSuave }]}>
              <Text style={[estilos.textoXp, { color: cores.texto }]}>{'⭐ ' + xp + ' XP'}</Text>
            </View>
          </View>
          <View style={estilos.espacoBarra}>
            <BarraProgresso porcentagem={calcularXpNoNivel(xp)} cor={cores.destaque} />
          </View>
          <Text style={[estilos.legenda, { color: cores.textoSuave }]}>
            {'Faltam ' + calcularXpQueFalta(xp) + ' XP para o nível ' + (nivel + 1)}
          </Text>
        </Card>

        <View style={estilos.grade}>
          <Indicador valor={total} legenda="Total de metas" cor={cores.texto} />
          <Indicador valor={concluidas} legenda="Concluídas" cor={cores.sucesso} />
        </View>
        <View style={estilos.grade}>
          <Indicador valor={pendentes} legenda="Pendentes" cor={cores.primaria} />
          <Indicador valor={taxa + '%'} legenda="Taxa de conclusão" cor={cores.secundaria} />
        </View>

        <Card estilo={estilos.secao}>
          <Text style={[estilos.subtitulo, { color: cores.texto }]}>Minutos por matéria</Text>
          {porMateria.length === 0 ? (
            <Text style={[estilos.vazio, { color: cores.textoSuave }]}>
              Cadastre e conclua missões para ver quanto você estudou de cada matéria. 📊
            </Text>
          ) : (
            porMateria.map((item) => (
              <View key={item.chave} style={estilos.itemMateria}>
                <View style={estilos.linhaMateria}>
                  <Text style={[estilos.legenda, { color: cores.texto }]}>{item.emoji + ' ' + item.nome}</Text>
                  <Text style={[estilos.legenda, { color: cores.textoSuave }]}>{item.minutos + ' min'}</Text>
                </View>
                <BarraProgresso porcentagem={calcularLargura(item.minutos, maiorValor)} cor={item.cor} altura={8} />
              </View>
            ))
          )}
        </Card>

        <Card estilo={[estilos.secao, estilos.linhaTema]}>
          <Ionicons name="moon-outline" size={22} color={cores.textoSuave} />
          <View style={estilos.textosTema}>
            <Text style={[estilos.corpoForte, { color: cores.texto }]}>Tema escuro</Text>
            <Text style={[estilos.legenda, { color: cores.textoSuave }]}>Para estudar à noite</Text>
          </View>
          <Switch
            value={tema === 'escuro'}
            onValueChange={alterarTema}
            trackColor={{ false: cores.borda, true: cores.primaria }}
            thumbColor="#FFFFFF"
            accessibilityLabel="Alternar tema escuro"
          />
        </Card>

        <BotaoPrimario titulo="Apagar todos os dados" tipo="perigo" aoPressionar={confirmarApagar} estilo={estilos.secao} />
      </ScrollView>
    </SafeAreaView>
  );
}

// Card da grade 2×2 de indicadores
function Indicador({ valor, legenda, cor }) {
  const { cores } = useEstudos();
  return (
    <Card estilo={estilos.indicador}>
      <Text style={[estilos.valor, { color: cor }]}>{valor}</Text>
      <Text style={[estilos.legenda, { color: cores.textoSuave }]}>{legenda}</Text>
    </Card>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1 },
  conteudo: { padding: espacos.lg, paddingBottom: espacos.xxl },
  titulo: { ...tipografia.titulo },
  secao: { marginTop: espacos.xl },
  linhaNivel: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  rotulo: { ...tipografia.rotulo },
  subtitulo: { ...tipografia.subtitulo, marginTop: 2 },
  seloXp: { borderRadius: raios.pilula, paddingHorizontal: espacos.md, paddingVertical: espacos.xs },
  textoXp: { ...tipografia.legenda },
  espacoBarra: { marginTop: espacos.md, marginBottom: espacos.sm },
  legenda: { ...tipografia.legenda },
  grade: { flexDirection: 'row', gap: espacos.md, marginTop: espacos.md },
  indicador: { flex: 1 },
  valor: { ...tipografia.titulo, marginBottom: 2 },
  vazio: { ...tipografia.corpo, marginTop: espacos.sm },
  itemMateria: { marginTop: espacos.md },
  linhaMateria: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: espacos.sm },
  linhaTema: { flexDirection: 'row', alignItems: 'center' },
  textosTema: { flex: 1, marginLeft: espacos.md },
  corpoForte: { ...tipografia.corpoForte },
});
