// Container padrão: fundo, cantos arredondados e sombra leve (no tema escuro, borda).
import { StyleSheet, View } from 'react-native';
import { useEstudos } from '../context/EstudosContext';
import { espacos, raios, sombra } from '../constants/tema';

export default function Card({ children, estilo }) {
  const { cores, tema } = useEstudos();

  // No escuro a sombra quase não aparece, então usamos uma borda fina
  let destaque = sombra;
  if (tema === 'escuro') {
    destaque = { borderWidth: 1, borderColor: cores.borda };
  }

  return (
    <View style={[estilos.card, destaque, { backgroundColor: cores.superficie }, estilo]}>
      {children}
    </View>
  );
}

const estilos = StyleSheet.create({
  card: {
    borderRadius: raios.lg,
    padding: espacos.lg,
  },
});
