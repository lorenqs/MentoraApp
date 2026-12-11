// Card de contador: número grande, legenda e uma faixa colorida no topo.
import { StyleSheet, Text, View } from 'react-native';
import Card from './Card';
import { useEstudos } from '../context/EstudosContext';
import { espacos, tipografia } from '../constants/tema';

export default function ContadorCard({ numero, legenda, cor }) {
  const { cores } = useEstudos();

  return (
    <Card estilo={estilos.card}>
      <View style={[estilos.faixa, { backgroundColor: cor }]} />
      <Text style={[estilos.numero, { color: cores.texto }]}>{numero}</Text>
      <Text style={[estilos.legenda, { color: cores.textoSuave }]}>{legenda}</Text>
    </Card>
  );
}

const estilos = StyleSheet.create({
  card: {
    flex: 1,
    overflow: 'hidden',
    paddingTop: espacos.lg + 4,
  },
  faixa: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 4,
  },
  numero: {
    ...tipografia.titulo,
  },
  legenda: {
    ...tipografia.legenda,
    marginTop: espacos.xs,
  },
});
