// Funções para salvar e carregar dados no AsyncStorage (armazenamento local do aparelho).
import AsyncStorage from '@react-native-async-storage/async-storage';

// Chaves com o prefixo @mentora: para não misturar com dados de outros apps
export const CHAVES = {
  metas: '@mentora:metas',
  perfil: '@mentora:perfil',
  recomendacao: '@mentora:recomendacao',
  tema: '@mentora:tema',
};

// Salva qualquer valor convertendo para texto JSON
export async function salvarDados(chave, valor) {
  try {
    await AsyncStorage.setItem(chave, JSON.stringify(valor));
  } catch (erro) {
    console.warn('Não foi possível salvar ' + chave, erro);
  }
}

// Carrega um valor; se não existir ou estiver corrompido, devolve o valor padrão
export async function carregarDados(chave, valorPadrao) {
  try {
    const texto = await AsyncStorage.getItem(chave);
    if (texto === null) {
      return valorPadrao;
    }
    return JSON.parse(texto);
  } catch (erro) {
    console.warn('Não foi possível carregar ' + chave, erro);
    return valorPadrao;
  }
}
