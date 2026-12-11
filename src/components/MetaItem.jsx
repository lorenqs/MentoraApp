// Linha de uma meta: círculo para concluir/desfazer, título, matéria, duração, editar e excluir.
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Card from './Card';
import { useEstudos } from '../context/EstudosContext';
import { buscarMateria } from '../constants/materias';
import { espacos, raios, tipografia } from '../constants/tema';

export default function MetaItem({ meta, aoAlternar, aoEditar, aoExcluir }) {
  const { cores } = useEstudos();
  const materia = buscarMateria(meta.materia);

  // Visual diferente para metas concluídas: círculo verde, texto riscado e opacidade menor
  let estiloCirculo = { borderColor: cores.borda, backgroundColor: 'transparent' };
  let estiloTitulo = { color: cores.texto };
  let opacidade = 1;
  if (meta.concluida) {
    estiloCirculo = { borderColor: cores.sucesso, backgroundColor: cores.sucesso };
    estiloTitulo = { color: cores.textoSuave, textDecorationLine: 'line-through' };
    opacidade = 0.75;
  }

  return (
    <Card estilo={estilos.card}>
      <Pressable
        onPress={aoAlternar}
        style={estilos.areaCirculo}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: meta.concluida }}
        accessibilityLabel={meta.concluida ? 'Desfazer conclusão' : 'Concluir missão'}
      >
        <View style={[estilos.circulo, estiloCirculo]}>
          {meta.concluida ? <Ionicons name="checkmark" size={18} color={cores.branco} /> : null}
        </View>
      </Pressable>

      <View style={[estilos.textos, { opacity: opacidade }]}>
        <Text style={[estilos.titulo, estiloTitulo]}>{meta.titulo}</Text>
        <View style={estilos.linhaInfo}>
          <Text style={[estilos.info, { color: cores.textoSuave }]}>
            {materia.emoji + ' ' + materia.nome + ' · ' + meta.duracaoMin + ' min'}
          </Text>
          {meta.concluida ? (
            <View style={[estilos.selo, { backgroundColor: cores.sucessoSuave }]}>
              <Text style={[estilos.textoSelo, { color: cores.sucesso }]}>Cumprida</Text>
            </View>
          ) : null}
        </View>
      </View>

      <Pressable onPress={aoEditar} style={estilos.botaoIcone} accessibilityLabel="Editar missão">
        <Ionicons name="pencil-outline" size={20} color={cores.textoSuave} />
      </Pressable>
      <Pressable onPress={aoExcluir} style={estilos.botaoIcone} accessibilityLabel="Excluir missão">
        <Ionicons name="trash-outline" size={20} color={cores.perigo} />
      </Pressable>
    </Card>
  );
}

const estilos = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: espacos.md,
    paddingHorizontal: espacos.sm,
    marginBottom: espacos.md,
  },
  areaCirculo: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  circulo: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textos: {
    flex: 1,
    marginLeft: espacos.xs,
  },
  titulo: {
    ...tipografia.corpoForte,
  },
  linhaInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginTop: 2,
  },
  info: {
    ...tipografia.legenda,
  },
  selo: {
    borderRadius: raios.pilula,
    paddingHorizontal: espacos.sm,
    paddingVertical: 2,
    marginLeft: espacos.sm,
  },
  textoSelo: {
    ...tipografia.legenda,
    fontSize: 12,
  },
  botaoIcone: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
