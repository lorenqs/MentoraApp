// Layout raiz: carrega a fonte Inter, envolve o app no EstudosProvider e define o Stack de telas.
import { ActivityIndicator, View } from 'react-native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import {
  useFonts,
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
} from '@expo-google-fonts/inter';
import { EstudosProvider, useEstudos } from '../context/EstudosContext';
import { coresClaras } from '../constants/cores';
import { fontes } from '../constants/tema';

export default function LayoutRaiz() {
  const [fontesCarregadas] = useFonts({ Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold });

  // Enquanto a fonte não carrega, mostra um indicador para não piscar a fonte padrão
  if (!fontesCarregadas) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: coresClaras.fundo }}>
        <ActivityIndicator size="large" color={coresClaras.primaria} />
      </View>
    );
  }

  return (
    <EstudosProvider>
      <NavegacaoPrincipal />
    </EstudosProvider>
  );
}

// Fica separado porque precisa ler o tema de dentro do EstudosProvider
function NavegacaoPrincipal() {
  const { cores, tema, carregando } = useEstudos();

  if (carregando) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: cores.fundo }}>
        <ActivityIndicator size="large" color={cores.primaria} />
      </View>
    );
  }

  // Texto da barra de status escuro no tema claro e claro no tema escuro
  let estiloBarra = 'dark';
  if (tema === 'escuro') {
    estiloBarra = 'light';
  }

  return (
    <>
      <StatusBar style={estiloBarra} />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: cores.fundo },
          headerShadowVisible: false,
          headerTintColor: cores.primaria,
          headerTitleAlign: 'left',
          headerTitleStyle: { fontFamily: fontes.semiNegrito, fontSize: 18, color: cores.texto },
          headerBackButtonDisplayMode: 'minimal',
          contentStyle: { backgroundColor: cores.fundo },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="resultado" options={{ title: 'Resultado' }} />
        <Stack.Screen name="meta/[id]" options={{ title: 'Editar missão' }} />
      </Stack>
    </>
  );
}
