// Estado global do app: metas, perfil do questionário, recomendação e tema.
// Todas as telas usam estes dados através do hook useEstudos().
import { createContext, useContext, useEffect, useState } from 'react';
import { coresClaras, coresEscuras } from '../constants/cores';
import { calcularHoras } from '../utils/calcularHoras';
import { obterDataDeHoje } from '../utils/datas';
import { CHAVES, carregarDados, salvarDados } from '../utils/storage';

const EstudosContext = createContext(null);

export function EstudosProvider({ children }) {
  const [metas, setMetas] = useState([]);
  const [perfil, setPerfil] = useState(null);
  const [recomendacao, setRecomendacao] = useState(null);
  const [tema, setTema] = useState('claro');
  const [carregando, setCarregando] = useState(true);

  // Ao abrir o app, busca tudo o que foi salvo no aparelho
  useEffect(() => {
    carregarTudo();
  }, []);

  async function carregarTudo() {
    const metasSalvas = await carregarDados(CHAVES.metas, []);
    const perfilSalvo = await carregarDados(CHAVES.perfil, null);
    const recomendacaoSalva = await carregarDados(CHAVES.recomendacao, null);
    const temaSalvo = await carregarDados(CHAVES.tema, 'claro');

    // Se os dados estiverem corrompidos (não for uma lista), começa vazio
    if (Array.isArray(metasSalvas)) {
      setMetas(metasSalvas);
    }
    setPerfil(perfilSalvo);
    setRecomendacao(recomendacaoSalva);
    if (temaSalvo === 'escuro') {
      setTema('escuro');
    }
    setCarregando(false);
  }

  // Salva sempre que algo muda, mas só depois do carregamento inicial.
  // Sem essa verificação, a lista vazia inicial apagaria os dados salvos.
  useEffect(() => {
    if (!carregando) {
      salvarDados(CHAVES.metas, metas);
    }
  }, [metas, carregando]);

  useEffect(() => {
    if (!carregando) {
      salvarDados(CHAVES.perfil, perfil);
      salvarDados(CHAVES.recomendacao, recomendacao);
    }
  }, [perfil, recomendacao, carregando]);

  useEffect(() => {
    if (!carregando) {
      salvarDados(CHAVES.tema, tema);
    }
  }, [tema, carregando]);

  // Cria uma nova meta pendente
  function adicionarMeta(titulo, materia, duracaoMin) {
    const novaMeta = {
      id: String(Date.now()),
      titulo: titulo,
      materia: materia,
      duracaoMin: duracaoMin,
      concluida: false,
      criadaEm: obterDataDeHoje(),
      concluidaEm: null,
    };
    setMetas([novaMeta, ...metas]);
  }

  // Altera título, matéria e duração de uma meta existente
  function editarMeta(id, titulo, materia, duracaoMin) {
    const atualizadas = metas.map((meta) => {
      if (meta.id === id) {
        return { ...meta, titulo: titulo, materia: materia, duracaoMin: duracaoMin };
      }
      return meta;
    });
    setMetas(atualizadas);
  }

  // Concluir ou desfazer: guarda a data para calcular o progresso de hoje
  function alternarConcluida(id) {
    const atualizadas = metas.map((meta) => {
      if (meta.id !== id) {
        return meta;
      }
      if (meta.concluida) {
        return { ...meta, concluida: false, concluidaEm: null };
      }
      return { ...meta, concluida: true, concluidaEm: obterDataDeHoje() };
    });
    setMetas(atualizadas);
  }

  function excluirMeta(id) {
    setMetas(metas.filter((meta) => meta.id !== id));
  }

  function buscarMetaPorId(id) {
    return metas.find((meta) => meta.id === id);
  }

  // Salva as respostas do questionário e já calcula a recomendação
  function salvarPerfil(novoPerfil) {
    setPerfil(novoPerfil);
    setRecomendacao(calcularHoras(novoPerfil));
  }

  function alterarTema() {
    if (tema === 'claro') {
      setTema('escuro');
    } else {
      setTema('claro');
    }
  }

  // Volta o app ao estado inicial (o tema escolhido é mantido)
  function apagarTudo() {
    setMetas([]);
    setPerfil(null);
    setRecomendacao(null);
  }

  // Objeto de cores usado pelas telas, de acordo com o tema
  let cores = coresClaras;
  if (tema === 'escuro') {
    cores = coresEscuras;
  }

  const valor = {
    metas, perfil, recomendacao, tema, cores, carregando,
    adicionarMeta, editarMeta, alternarConcluida, excluirMeta, buscarMetaPorId,
    salvarPerfil, alterarTema, apagarTudo,
  };

  return <EstudosContext.Provider value={valor}>{children}</EstudosContext.Provider>;
}

// Atalho para acessar o contexto nas telas: const { metas } = useEstudos();
export function useEstudos() {
  return useContext(EstudosContext);
}
