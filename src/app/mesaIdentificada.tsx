import { useState } from "react"; //Para mudar o estado do botão

import { buscarToken } from "@/services/authService"; //Busca o token gerado (local por enquanto)

import { Text, View, ImageBackground, Image, Pressable } from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { router, useLocalSearchParams } from "expo-router"; //Continuar os parâmetros da mesa

import { globalStyle } from "@/styles/globalStyle";
import { mesaIdentificadaStyle } from "@/styles/mesaIdentificadaStyle";

export default function MesaIdentificada() {

    // Recebe o código da mesa
    const { mesa } = useLocalSearchParams<{ mesa: string }>();

    // Extrai somente o número da mesa
    const numeroMesa = mesa?.replace("MESA_", "") ?? "";

    const [carregando, setCarregando] = useState(false);

    async function continuarAtendimento() {

        if (carregando) {
            return;
        }

        setCarregando(true);

        try {
            const token = await buscarToken();
            if (token) {
                //QUANDO CRIAR A TELA HOME IRÁ REDIRECIONAR PARA A HOME
                router.replace({
                    pathname: "/",
                    params: { mesa }
                });
            } else {
                router.push({
                    pathname: "/login",
                    params: { mesa }
                });
            }
        } catch (erro) {
            console.log("Erro ao consultar token:", erro);
            router.push({
                pathname: "/login",
                params: { mesa }
            });
        } finally {
            setCarregando(false);
        }
    }

    return (
        <View style={globalStyle.tela}>
            <ImageBackground
                source={require("../../assets/images/background.png")}
                resizeMode="stretch"
                style={globalStyle.tela}
            >
                <ImageBackground
                    source={require("../../assets/images/background.png")}
                    resizeMode="stretch"
                    style={globalStyle.background}
                >
                    <SafeAreaView style={globalStyle.safearea}>

                        <View style={globalStyle.conteudo}>

                            {/* Botão Voltar */}
                            <Pressable
                                style={mesaIdentificadaStyle.btnVoltar}
                                onPress={() => router.back()}
                            >
                                <Image
                                    source={require("../../assets/images/icones/navegacao/caramelo/voltar.png")}
                                    style={mesaIdentificadaStyle.setaVoltar}
                                />

                            </Pressable>

                            {/* Cabeçalho */}
                            <View>

                                <Image
                                    source={require("../../assets/images/logo.png")}
                                    style={[globalStyle.logo, mesaIdentificadaStyle.logo]}
                                />

                                <Text style={globalStyle.titulo}>
                                    Mesa <Text style={globalStyle.spanTitulo}>Identificada</Text>
                                </Text>

                                <Text
                                    style={[
                                        globalStyle.subtitulo,
                                        mesaIdentificadaStyle.subtitulo
                                    ]}
                                >
                                    Seu QR Code foi reconhecido com sucesso.
                                    {"\n"}
                                    Você está conectado à <Text style={globalStyle.spanTitulo}>MESA {numeroMesa}</Text>
                                </Text>

                            </View>
                            {/* Card da mesa identificada */}
                            <View style={mesaIdentificadaStyle.cardMesa}>

                                <Image
                                    source={require("../../assets/images/icones/conta_e_cadastro/caramelo/termos.png")}
                                    style={mesaIdentificadaStyle.iconeConfirmacao}
                                    resizeMode="contain"
                                />

                                <Text style={mesaIdentificadaStyle.numeroMesa}>
                                    Mesa {numeroMesa}
                                </Text>

                                <Text style={mesaIdentificadaStyle.textoAtendimento}>
                                    Pronto para iniciar seu atendimento
                                </Text>

                            </View>

                            {/* Card informativo */}
                            <View style={mesaIdentificadaStyle.cardInformativo}>

                                <View style={mesaIdentificadaStyle.areaIcone}>

                                    <Image
                                        source={require("../../assets/images/icones/conta_e_cadastro/caramelo/usuarios.png")}
                                        style={mesaIdentificadaStyle.iconeClientes}
                                        resizeMode="contain"
                                    />

                                </View>

                                <View style={mesaIdentificadaStyle.divisor} />

                                <View style={mesaIdentificadaStyle.areaTexto}>

                                    <Text style={mesaIdentificadaStyle.textoInformativo}>
                                        Vários clientes podem participar do mesmo
                                        atendimento
                                    </Text>

                                </View>

                            </View>

                            {/* Botão Continuar */}
                            <Pressable
                                style={[globalStyle.button, mesaIdentificadaStyle.btnContinuar]}
                                onPress={continuarAtendimento}
                            >
                                <Text style={mesaIdentificadaStyle.btnTexto}>{carregando ? "Aguarde..." : "Continuar"}</Text>
                                <Image
                                    source={require("../../assets/images/icones/navegacao/marrom_escuro/avancar.png")}
                                    style={mesaIdentificadaStyle.btnImagem}
                                />
                            </Pressable>

                        </View>


                    </SafeAreaView>
                </ImageBackground>
            </ImageBackground>
        </View>
    );
}