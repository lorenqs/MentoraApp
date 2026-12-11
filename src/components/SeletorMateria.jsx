// Lista horizontal de matérias com emoji. Mostra qual está escolhida.
import { ScrollView, StyleSheet } from 'react-native';
import Chip from './Chip';
import { materias } from '../constants/materias';

export default function SeletorMateria({ materiaEscolhida, aoEscolher }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={estilos.lista}>
      {materias.map((materia) => (
        <Chip
          key={materia.chave}
          texto={materia.emoji + ' ' + materia.nome}
          selecionado={materia.chave === materiaEscolhida}
          aoPressionar={() => aoEscolher(materia.chave)}
        />
      ))}
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  lista: {
    flexGrow: 0,
  },
});
