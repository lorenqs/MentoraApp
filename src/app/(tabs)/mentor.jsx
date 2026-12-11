// Tela Mentor: questionário com uma pergunta por vez.
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import BarraProgresso from '../../components/BarraProgresso';
import BotaoPrimario from '../../components/BotaoPrimario';
import OpcaoPergunta from '../../components/OpcaoPergunta';
import { useEstudos } from '../../context/EstudosContext';
import { perguntas } from '../../constants/perguntas';
import { espacos, tipografia } from '../../constants/tema';

export default function TelaMentor() {
  const { perfil, salvarPerfil, cores } = useEstudos();
  const [indice, setIndice] = useState(0);
  const [respostas, setRespostas] = useState({});

  // Se o aluno já respondeu antes, as respostas anteriores aparecem marcadas
  useEffect(() => {
    if (perfil) {
      setRespostas(perfil);
    } else {
      setRespostas({});
    }
  }, [perfil]);

  const pergunta = perguntas[indice];
  const respostaAtual = respostas[pergunta.chave];
  const ehUltima = indice === perguntas.length - 1;

  function escolherOpcao(valor) {
    setRespostas({ ...respostas, [pergunta.chave]: valor });
  }

  function voltar() {
    if (indice > 0) {
      setIndice(indice - 1);
    }
  }

  // Na última pergunta, salva o perfil (que calcula a recomendação) e abre o resultado
  function avancar() {
    if (ehUltima) {
      salvarPerfil(respostas);
      setIndice(0);
      router.push('/resultado');
    } else {
      setIndice(indice + 1);
    }
  }

  const porcentagem = ((indice + 1) / perguntas.length) * 100;

  return (
    <SafeAreaView style={[estilos.tela, { backgroundColor: cores.fundo }]} edges={['top']}>
      <ScrollView contentContainerStyle={estilos.conteudo}>
        <View style={estilos.indicador}>
          <Text style={[estilos.rotulo, { color: cores.secundaria }]}>🧭 Mentor</Text>
          <Text style={[estilos.contagem, { color: cores.textoSuave }]}>
            {'Pergunta ' + (indice + 1) + ' de ' + perguntas.length}
          </Text>
        </View>
        <BarraProgresso porcentagem={porcentagem} cor={cores.secundaria} altura={6} />

        <Text style={[estilos.pergunta, { color: cores.texto }]}>{pergunta.texto}</Text>

        {pergunta.opcoes.map((opcao) => (
          <OpcaoPergunta
            key={String(opcao.valor)}
            emoji={opcao.emoji}
            rotulo={opcao.rotulo}
            selecionada={respostaAtual === opcao.valor}
            aoPressionar={() => escolherOpcao(opcao.valor)}
          />
        ))}
      </ScrollView>

      <View style={[estilos.rodape, { backgroundColor: cores.fundo, borderTopColor: cores.borda }]}>
        <BotaoPrimario titulo="Voltar" tipo="secundario" aoPressionar={voltar} desabilitado={indice === 0} estilo={estilos.botao} />
        <BotaoPrimario
          titulo={ehUltima ? 'Ver resultado' : 'Próxima'}
          aoPressionar={avancar}
          desabilitado={respostaAtual === undefined}
          estilo={estilos.botao}
        />
      </View>
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1 },
  conteudo: { padding: espacos.lg, paddingBottom: espacos.xl },
  indicador: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: espacos.sm },
  rotulo: { ...tipografia.rotulo },
  contagem: { ...tipografia.legenda },
  pergunta: { ...tipografia.titulo, marginTop: espacos.xl, marginBottom: espacos.xl },
  rodape: {
    flexDirection: 'row',
    gap: espacos.md,
    paddingHorizontal: espacos.lg,
    paddingVertical: espacos.md,
    borderTopWidth: 1,
  },
  botao: { flex: 1 },
});
