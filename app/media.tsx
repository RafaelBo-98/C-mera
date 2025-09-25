//Importa expo-router:
//Link: Cria links de navegação
//Stack: manipula opções de tela - não estamos usando diretamente 
//useLocalSearchParams: pega parâmetros passados pela rota (ex.: ?media=...&type=...)
//useRouter: permite navegação programática (ex.: voltar, avançar, etc.)
import { Link, Stack, useLocalSearchParams, useRouter } from "expo-router";

//Importa componentes do React-Native
//Alert: exibe uma caixa de diálogo (popup)
//Image: renderizar imagem.
//StyleSheet: criar e renderizar estilos.
import { Alert, Image, StyleSheet } from "react-native";

//Importa componentes de suporte de temas
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";

//Botão customizado - CITAR COMPONENTE NA PRÓXIMA AULA
import ObscuraButton from "@/components/ObscuraButton"

//Função da expo media library para salvar arquivos (fotos/vídeos) na galeria do dispositivo.
import { saveToLibraryAsync } from "expo-media-library";


export default function MediaScreen() {
    const {media, type} = useLocalSearchParams();
    const router = userRouter ();

    console.log (media, type);

    return (
        <ThemedView style={styles.conteiner}>
            {
                type === "photo" ? (
                        <Image
                            source={{url: `file://${media}`}}
                            style={{width: "100%", height: "80%", reziseMode: "contain"}}  
                        />
                    ) : null    
            }

            < ObscuraButton 
                Tittle="Salvar na Galeria"
                conteinerStyle={{ alignSelf: "center" }}
                onPress={async () => {
                    saveToLibraryAsync (media as string);
                    router.back();
                }}
            /> 

            <Link href="/" style=(styles.link)>
                <ThemedText type="link">Deletar e voltar a tela iinicial</ThemedText>
        </ThemedView>
    );
}


//StyleSheet
const styles = StylesSheet.create({
    coneteiner: {
        flex: 1,
        padding: 20,
    },
    link: {
        marginTop: 15,
        paddingVertical: 15,
        alignSelf: "center"
    }
})