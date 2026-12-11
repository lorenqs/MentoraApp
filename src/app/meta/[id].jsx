// Tela Editar meta: abre com os dados atuais e salva as alterações.
import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import BotaoPrimario from '../../components/BotaoPrimario';
import CampoTexto from '../../components/CampoTexto';
import Card from '../../components/Card';
import EstadoVazio from '../../components/EstadoVazio';
import SeletorMateria from '../../components/SeletorMateria';
import { useEstudos } from '../../context/EstudosContext';
import { espacos, tipografia } from '../../constants/tema';
import { validarMeta } from '../../utils/validacao';

export default function TelaEditarMeta() {
  const { id } = useLocalSearchParams();
  const { buscarMetaPorId, cores } = useEstudos();
  const meta = buscarMetaPorId(id);

  // Se a meta não existir (por exemplo, foi excluída), avisa em vez de quebrar
  if (!meta) {
    return (
      <View style={[estilos.telaVazia, { backgroundColor: cores.fundo }]}>
        <EstadoVazio
          emoji="🔎"
          titulo="Missão não encontrada"
          texto="Ela pode ter sido excluída."
          tituloBotao="Voltar"
          aoPressionar={() => router.back()}
        />
      </View>
    );
  }

  return <FormularioEdicao meta={meta} />;
}

// O formulário fica em outro componente para iniciar os estados já com os dados da meta
function FormularioEdicao({ meta }) {
  const { editarMeta, cores } = useEstudos();
  const [titulo, setTitulo] = useState(meta.titulo);
  const [materia, setMateria] = useState(meta.materia);
  const [duracao, setDuracao] = useState(String(meta.duracaoMin));

  function aoSalvar() {
    const erro = validarMeta(titulo, duracao);
    if (erro !== '') {
      Alert.alert('Atenção', erro);
      return;
    }
    editarMeta(meta.id, titulo.trim(), materia, Number(duracao));
    router.back();
  }

  return (
    <KeyboardAvoidingView
      style={[estilos.tela, { backgroundColor: cores.fundo }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={estilos.conteudo} keyboardShouldPersistTaps="handled">
        <Card>
          <CampoTexto rotulo="Título" valor={titulo} aoMudar={setTitulo} maximo={60} />
          <Text style={[estilos.rotuloCampo, { color: cores.textoSuave }]}>Matéria</Text>
          <SeletorMateria materiaEscolhida={materia} aoEscolher={setMateria} />
          <View style={estilos.espaco} />
          <CampoTexto rotulo="Duração (min)" valor={duracao} aoMudar={setDuracao} teclado="numeric" maximo={3} />
        </Card>
        <BotaoPrimario titulo="Salvar alterações" aoPressionar={aoSalvar} estilo={estilos.botao} />
        <BotaoPrimario titulo="Cancelar" tipo="secundario" aoPressionar={() => router.back()} estilo={estilos.botaoSecundario} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1 },
  telaVazia: { flex: 1, justifyContent: 'center' },
  conteudo: { padding: espacos.lg, paddingBottom: espacos.xxl },
  rotuloCampo: { ...tipografia.legenda, marginBottom: espacos.sm },
  espaco: { height: espacos.lg },
  botao: { marginTop: espacos.xl },
  botaoSecundario: { marginTop: espacos.md },
});
