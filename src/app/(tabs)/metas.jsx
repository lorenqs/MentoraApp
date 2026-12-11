// Tela Metas: cadastro, lista, concluir/desfazer, editar, excluir, filtros e contadores.
// É a evolução da tela principal do AppTarefas feito em aula.
import { useEffect, useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import BotaoPrimario from '../../components/BotaoPrimario';
import CampoTexto from '../../components/CampoTexto';
import Card from '../../components/Card';
import Chip from '../../components/Chip';
import ContadorCard from '../../components/ContadorCard';
import EstadoVazio from '../../components/EstadoVazio';
import MetaItem from '../../components/MetaItem';
import SeletorMateria from '../../components/SeletorMateria';
import { useEstudos } from '../../context/EstudosContext';
import { espacos, raios, tipografia } from '../../constants/tema';
import { calcularXpDaMeta } from '../../utils/gamificacao';
import { sortearComemoracao } from '../../utils/mensagens';
import { validarMeta } from '../../utils/validacao';

const FILTROS = ['Todas', 'Pendentes', 'Concluídas'];

export default function TelaMetas() {
  const { metas, recomendacao, adicionarMeta, alternarConcluida, excluirMeta, cores } = useEstudos();
  const [titulo, setTitulo] = useState('');
  const [materia, setMateria] = useState('matematica');
  const [duracao, setDuracao] = useState('25');
  const [filtro, setFiltro] = useState('Todas');
  const [comemoracao, setComemoracao] = useState('');

  // A duração padrão acompanha o tempo de foco escolhido no questionário
  useEffect(() => {
    if (recomendacao) {
      setDuracao(String(recomendacao.focoMin));
    }
  }, [recomendacao]);

  function aoAdicionar() {
    const erro = validarMeta(titulo, duracao);
    if (erro !== '') {
      Alert.alert('Atenção', erro);
      return;
    }
    adicionarMeta(titulo.trim(), materia, Number(duracao));
    setTitulo('');
  }

  // Ao concluir, mostra o XP ganho por 2 segundos
  function aoAlternar(meta) {
    alternarConcluida(meta.id);
    if (!meta.concluida) {
      setComemoracao('+' + calcularXpDaMeta(meta) + ' XP! ' + sortearComemoracao());
      setTimeout(() => setComemoracao(''), 2000);
    }
  }

  function aoExcluir(meta) {
    Alert.alert('Excluir missão', 'Deseja excluir "' + meta.titulo + '"?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Excluir', style: 'destructive', onPress: () => excluirMeta(meta.id) },
    ]);
  }

  const concluidas = metas.filter((meta) => meta.concluida);
  const pendentes = metas.filter((meta) => !meta.concluida);

  let metasVisiveis = metas;
  if (filtro === 'Pendentes') {
    metasVisiveis = pendentes;
  } else if (filtro === 'Concluídas') {
    metasVisiveis = concluidas;
  }

  return (
    <SafeAreaView style={[estilos.tela, { backgroundColor: cores.fundo }]} edges={['top']}>
      <KeyboardAvoidingView style={estilos.tela} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={estilos.conteudo} keyboardShouldPersistTaps="handled">
          <Text style={[estilos.titulo, { color: cores.texto }]}>Metas</Text>

          <View style={estilos.contadores}>
            <ContadorCard numero={concluidas.length} legenda="✅ Missões cumpridas" cor={cores.sucesso} />
            <ContadorCard numero={pendentes.length} legenda="⏳ Missões na fila" cor={cores.primaria} />
          </View>

          <Card estilo={estilos.secao}>
            <Text style={[estilos.rotulo, { color: cores.textoSuave }]}>Nova missão</Text>
            <CampoTexto rotulo="Título" valor={titulo} aoMudar={setTitulo} placeholder="Ex.: Revisar frações" maximo={60} />
            <Text style={[estilos.rotuloCampo, { color: cores.textoSuave }]}>Matéria</Text>
            <SeletorMateria materiaEscolhida={materia} aoEscolher={setMateria} />
            <View style={estilos.espaco} />
            <CampoTexto rotulo="Duração (min)" valor={duracao} aoMudar={setDuracao} teclado="numeric" maximo={3} />
            <BotaoPrimario titulo="Adicionar missão" aoPressionar={aoAdicionar} />
          </Card>

          <View style={estilos.filtros}>
            {FILTROS.map((nome) => (
              <Chip key={nome} texto={nome} selecionado={filtro === nome} aoPressionar={() => setFiltro(nome)} />
            ))}
          </View>

          <Text style={[estilos.rotulo, estilos.rotuloLista, { color: cores.textoSuave }]}>Suas missões</Text>
          {metasVisiveis.length === 0 ? (
            <EstadoVazio
              emoji="📭"
              titulo="Nenhuma missão por aqui"
              texto="Adicione uma missão de estudo no formulário acima para começar."
            />
          ) : (
            metasVisiveis.map((meta) => (
              <MetaItem
                key={meta.id}
                meta={meta}
                aoAlternar={() => aoAlternar(meta)}
                aoEditar={() => router.push('/meta/' + meta.id)}
                aoExcluir={() => aoExcluir(meta)}
              />
            ))
          )}
        </ScrollView>
      </KeyboardAvoidingView>

      {comemoracao !== '' ? (
        <View style={[estilos.comemoracao, { backgroundColor: cores.sucesso }]}>
          <Text style={estilos.textoComemoracao}>{comemoracao}</Text>
        </View>
      ) : null}
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1 },
  conteudo: { padding: espacos.lg, paddingBottom: espacos.xxl },
  titulo: { ...tipografia.titulo },
  contadores: { flexDirection: 'row', gap: espacos.md, marginTop: espacos.xl },
  secao: { marginTop: espacos.xl },
  rotulo: { ...tipografia.rotulo, marginBottom: espacos.md },
  rotuloCampo: { ...tipografia.legenda, marginBottom: espacos.sm },
  espaco: { height: espacos.lg },
  filtros: { flexDirection: 'row', marginTop: espacos.xl },
  rotuloLista: { marginTop: espacos.xl },
  comemoracao: {
    position: 'absolute',
    bottom: espacos.lg,
    left: espacos.lg,
    right: espacos.lg,
    borderRadius: raios.md,
    padding: espacos.md,
    alignItems: 'center',
  },
  textoComemoracao: { ...tipografia.corpoForte, color: '#FFFFFF' },
});
