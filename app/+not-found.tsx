//Importa o link e stack do expo-router: essencial para comunicação da biblioteca.
//Link: usado para navegar entre rotas.
//Stack: permite definir configurações da tela atual em pilha.
import { Link, Stack } from 'expo-router';

//Importa para criar estilos nativos.
import { StyleSheet } from 'react-native';

//Importam compenentes customizados que aplicam tema.
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';


//Componente principal da tela 'not-found'
export default function NotFoundScreen() {
  return (
    <>
    {/*Configura o título da tela dentro do Stack */}
      <Stack.Screen options={{ title: 'Oops!' }} />

      {/*Usa ThemedView como conteiner de tela*/}
      <ThemedView style={styles.container}>

        {/*Mensagem de erro */}
        <ThemedText type="title">Essa tela não existe.</ThemedText>

        {/*Link que leva o usuário de volta a Home (rota "/") */}
        <Link href="/" style={styles.link}>
          <ThemedText type="link">Volte para a tela inicial.</ThemedText>
        </Link>
      </ThemedView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, //ocupa a tela inteira
    alignItems: 'center', //centraliza elementos no eixo horizontal
    justifyContent: 'center', //centraliza elementos no eixo vertical
    padding: 20, //espaçamento interno
  },
  link: {
    marginTop: 15, //espaço acima do link
    paddingVertical: 15, //espaçamento interno vertical (top e botton)
  },
});
