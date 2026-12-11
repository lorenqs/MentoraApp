// Validação do formulário de metas (usada em Metas e em Editar meta).

// Devolve a mensagem de erro, ou um texto vazio se estiver tudo certo
export function validarMeta(titulo, duracaoTexto) {
  if (titulo.trim() === '') {
    return 'Digite um título para a missão.';
  }
  const duracao = Number(duracaoTexto);
  if (!Number.isInteger(duracao) || duracao < 5 || duracao > 240) {
    return 'A duração deve ser um número inteiro entre 5 e 240 minutos.';
  }
  return '';
}
