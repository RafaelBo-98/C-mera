//Importação de temas claro e escuro e theme provider para componentes do app
import { DarkTheme, 
         DefaultTheme,
         ThemeProvider
 } from '@react-navigation/native';
 
//hook do expo para carregar fontes personalizadas.
import { useFonts } from 'expo-font';

//Usado para navegação em pilha (stack navigation).
import { Stack } from 'expo-router';

//Biblioteca do expo para controlar a Splashscreen (tela de abertura).
import * as SplashScreen from "expo-splash-screen";

//hook nativo do react para efeitos colaterais.
import { useEffect } from 'react';

//Importa a biblioteca necessária para criar animações.
import 'react-native-reanimated'; 

//Hook customizado para detectar se o dispositivo está em modo escuro ou claro.
import { useColorScheme } from '@/hooks/useColorScheme';

//Componente que habilita o uso de gestos (arrastar, deslizar, etc.)
import { GestureHandlerRootView } from 'react-native-gesture-handler';

//Impede que a splash desapareça automaticamente 
//Só será escondida manualmente quando os recursos terminarem de carregar.
SplashScreen.preventAutoHideAsync();


export default function RootLayout() {
  //Detecta se o usuário está no tema claro ou escuro.
  const colorScheme = useColorScheme();
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  useEffect( () =>{
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    // Async font loading only occurs in development.
    return null;
  }

  return(
    <GestureHandlerRootView>
      {/*aplica o tema do app - aqui está fixo no tema escuro*/}
      {/*Poderia ser condicional: value={colorScheme === 'dark' ? DarkTheme : DefaultTheme} */}
      <ThemeProvider value={DarkTheme}>
          <Stack>
            <Stack.Screen name="index" options={{headerShown: false}}/>

            <Stack.Screen
              name="permissions"
              options={{presentation: "modal", headerShown: true}}
            />

            <Stack.Screen
            name="media"
            options={{presentation: "modal", headerShown: true}}
            />

            {/*Tela de erro (not-found), aparece como modal*/}
            <Stack.Screen name="+not-found" options={{presentation: "modal"}}/>
        </Stack>
      </ThemeProvider>
    </GestureHandlerRootView>
  )

  
}
