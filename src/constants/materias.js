// Matérias (categorias) que podem ser escolhidas em cada meta.
// A "cor" é usada nas barras de minutos por matéria da tela Progresso.

export const materias = [
  { chave: 'matematica', nome: 'Matemática', emoji: '📐', cor: '#3B82F6' },
  { chave: 'portugues', nome: 'Português', emoji: '📖', cor: '#8B5CF6' },
  { chave: 'ciencias', nome: 'Ciências', emoji: '🔬', cor: '#16A34A' },
  { chave: 'historia', nome: 'História', emoji: '🏛️', cor: '#F59E0B' },
  { chave: 'idiomas', nome: 'Idiomas', emoji: '🌎', cor: '#0EA5E9' },
  { chave: 'programacao', nome: 'Programação', emoji: '💻', cor: '#EC4899' },
  { chave: 'outra', nome: 'Outra', emoji: '✏️', cor: '#64748B' },
];

// Procura uma matéria pela chave; se não achar, devolve "Outra"
export function buscarMateria(chave) {
  const encontrada = materias.find((materia) => materia.chave === chave);
  if (encontrada) {
    return encontrada;
  }
  return materias[materias.length - 1];
}
