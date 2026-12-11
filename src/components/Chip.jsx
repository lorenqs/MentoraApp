// Chip (pílula) usado nas matérias e nos filtros da lista.
import { Pressable, StyleSheet, Text } from 'react-native';
import { useEstudos } from '../context/EstudosContext';
import { espacos, raios, tipografia } from '../constants/tema';

export default function Chip({ texto, selecionado, aoPressionar }) {
  const { cores } = useEstudos();

  let corFundo = cores.superficie;
  let corBorda = cores.borda;
  let corTexto = cores.texto;
  if (selecionado) {
    corFundo = cores.primariaSuave;
    corBorda = cores.primariaSuave;
    corTexto = cores.primaria;
  }

  return (
    <Pressable
      onPress={aoPressionar}
      accessibilityRole="button"
      accessibilityState={{ selected: selecionado }}
      style={({ pressed }) => [
        estilos.chip,
        { backgroundColor: corFundo, borderColor: corBorda },
        pressed && estilos.pressionado,
      ]}
    >
      <Text style={[estilos.texto, { color: corTexto }]}>{texto}</Text>
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  chip: {
    height: 36,
    borderRadius: raios.pilula,
    borderWidth: 1,
    paddingHorizontal: espacos.md,
    justifyContent: 'center',
    marginRight: espacos.sm,
  },
  texto: {
    ...tipografia.legenda,
    fontSize: 14,
  },
  pressionado: {
    opacity: 0.85,
  },
});
