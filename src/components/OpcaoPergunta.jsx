// Alternativa do questionário. Quando escolhida, fica roxa com um check.
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useEstudos } from '../context/EstudosContext';
import { espacos, raios, tipografia } from '../constants/tema';

export default function OpcaoPergunta({ emoji, rotulo, selecionada, aoPressionar }) {
  const { cores } = useEstudos();

  let corFundo = cores.superficie;
  let corBorda = cores.borda;
  let larguraBorda = 1;
  let corTexto = cores.texto;
  if (selecionada) {
    corFundo = cores.secundariaSuave;
    corBorda = cores.secundaria;
    larguraBorda = 2;
    corTexto = cores.secundaria;
  }

  return (
    <Pressable
      onPress={aoPressionar}
      accessibilityRole="radio"
      accessibilityState={{ checked: selecionada }}
      style={({ pressed }) => [
        estilos.opcao,
        { backgroundColor: corFundo, borderColor: corBorda, borderWidth: larguraBorda },
        pressed && estilos.pressionado,
      ]}
    >
      <Text style={[estilos.texto, { color: corTexto }]}>{emoji + '  ' + rotulo}</Text>
      {selecionada ? (
        <View style={[estilos.check, { backgroundColor: cores.secundaria }]}>
          <Ionicons name="checkmark" size={16} color={cores.branco} />
        </View>
      ) : null}
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  opcao: {
    minHeight: 56,
    borderRadius: raios.md,
    paddingHorizontal: espacos.lg,
    paddingVertical: espacos.md,
    marginBottom: espacos.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  texto: {
    ...tipografia.corpoForte,
    flex: 1,
  },
  check: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: espacos.sm,
  },
  pressionado: {
    opacity: 0.85,
  },
});
