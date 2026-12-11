// Campo de texto com rótulo. Ao focar, a borda fica azul e mais grossa.
import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { useEstudos } from '../context/EstudosContext';
import { espacos, raios, tipografia } from '../constants/tema';

export default function CampoTexto({ rotulo, valor, aoMudar, placeholder, teclado, maximo }) {
  const { cores } = useEstudos();
  const [focado, setFocado] = useState(false);

  let corBorda = cores.borda;
  let larguraBorda = 1;
  if (focado) {
    corBorda = cores.primaria;
    larguraBorda = 2;
  }

  return (
    <View style={estilos.container}>
      <Text style={[estilos.rotulo, { color: cores.textoSuave }]}>{rotulo}</Text>
      <TextInput
        value={valor}
        onChangeText={aoMudar}
        placeholder={placeholder}
        placeholderTextColor={cores.textoSuave}
        keyboardType={teclado || 'default'}
        maxLength={maximo}
        onFocus={() => setFocado(true)}
        onBlur={() => setFocado(false)}
        accessibilityLabel={rotulo}
        style={[
          estilos.campo,
          { borderColor: corBorda, borderWidth: larguraBorda, color: cores.texto, backgroundColor: cores.superficie },
        ]}
      />
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    marginBottom: espacos.lg,
  },
  rotulo: {
    ...tipografia.legenda,
    marginBottom: espacos.sm,
  },
  campo: {
    ...tipografia.corpo,
    height: 52,
    borderRadius: raios.md,
    paddingHorizontal: espacos.lg,
  },
});
