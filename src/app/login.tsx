import { Text, View, ImageBackground, Image, Pressable, TextInput, Platform, Alert } from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { useState } from "react";

import { router, useLocalSearchParams } from "expo-router";

import { globalStyle } from "@/styles/globalStyle";
import { loginStyle } from "@/styles/loginStyle";

import { cor } from "@/styles/variaveis";

import { salvarToken } from "@/services/authService";

export default function Login() {

    // Recebe o código da mesa
    const { mesa } = useLocalSearchParams<{ mesa: string }>();

    // Variáveis do formulário
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [carregando, setCarregando] = useState(false);
    const [mensagemErro, setMensagemErro] = useState("");
    // Função para realizar o login
    async function entrar() {
        setMensagemErro("");
        if (email.trim() === "" || senha.trim() === "") {
            setMensagemErro("Preencha o e-mail e a senha.");
            return;
        }

        if (carregando) {
            return;
        }
        setCarregando(true);

        try {
            // Login simulado enquanto não temos API
            if (!__DEV__) {
                throw new Error("Login simulado indisponível.");
            }

            if (
                email.trim().toLowerCase() !== "teste"
                || senha !== "123456"
            ) {
                setMensagemErro("E-mail ou senha inválidos.");
                return;
            }

            const token = "TOKEN_SIMULADO_BARISTA";

            // Armazena o token
            await salvarToken(token);

            console.log("Login simulado realizado.");
            console.log("Mesa identificada:", mesa);

            // Redireciona para a Home
            router.replace({
                pathname: "/",
                params: { mesa }
            });

        } catch (erro) {
            console.log("Erro ao realizar login:", erro);
            setMensagemErro("Não foi possível realizar o login.");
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
                            <Image
                                source={require("../../assets/images/logo.png")}
                                style={[
                                    globalStyle.logo,
                                    loginStyle.logo
                                ]}
                            />
                            <Text style={globalStyle.titulo}>
                                Faça seu{" "}
                                <Text style={globalStyle.spanTitulo}>
                                    Login
                                </Text>
                            </Text>
                            <Text
                                style={[
                                    globalStyle.subtitulo,
                                    loginStyle.subtitulo
                                ]}
                            >
                                Acesse sua conta e aproveite
                                {"\n"}
                                uma experiência completa
                            </Text>

                            {/* Formulário */}
                            <View style={loginStyle.formulario}>
                                {/* Campo E-mail */}
                                <View style={loginStyle.campo}>
                                    <Image source={require("../../assets/images/icones/conta_e_cadastro/branco/email.png")} style={loginStyle.iconeCampo}/>
                                    <TextInput
                                        style={loginStyle.input} placeholder="E-mail" placeholderTextColor={cor.branco}
                                        keyboardType="email-address"
                                        autoCapitalize="none" autoCorrect={false} autoComplete="email"
                                        value={email} onChangeText={setEmail} accessibilityLabel="E-mail"
                                    />
                                </View>
                                {/* Campo Senha */}
                                <View style={loginStyle.campo}>
                                    <Image source={require("../../assets/images/icones/conta_e_cadastro/branco/cadeado.png")} style={loginStyle.iconeCampo}/>
                                    <TextInput
                                        style={loginStyle.input} placeholder="Senha"
                                        placeholderTextColor={cor.branco} secureTextEntry={true}
                                        autoCapitalize="none" autoCorrect={false} autoComplete="current-password"
                                        value={senha} onChangeText={setSenha} onSubmitEditing={entrar} accessibilityLabel="Senha"
                                    />
                                </View>

                                {/* Mensagem de erro */}
                                {mensagemErro !== "" && (
                                    <Text style={loginStyle.mensagemErro}>
                                        {mensagemErro}
                                    </Text>
                                )}

                                {/* Botão Entrar */}
                                <Pressable
                                    style={[
                                        globalStyle.button,
                                        loginStyle.btnEntrar
                                    ]}
                                    onPress={entrar}
                                    disabled={carregando}
                                >
                                    <Text style={loginStyle.btnTexto}>
                                        {carregando ? "Entrando..." : "Entrar"}
                                    </Text>
                                    <Image
                                        source={require("../../assets/images/icones/navegacao/marrom_escuro/avancar.png")}
                                        style={loginStyle.btnImagem}
                                    />
                                </Pressable>
                                {/* Separador */}
                                <Text style={loginStyle.separador}>
                                    OU
                                </Text>
                                {/* Botão Criar Conta */}
                                <Pressable
                                    style={loginStyle.btnCriarConta}
                                    onPress={() => router.replace("/")}
                                >
                                    <Image
                                        source={require("../../assets/images/icones/conta_e_cadastro/branco/usuario.png")}
                                        style={loginStyle.iconeCriarConta}
                                    />
                                    <Text style={loginStyle.textoCriarConta}>
                                        Criar conta
                                    </Text>
                                </Pressable>

                                {/* Esqueci minha senha */}
                                <Pressable
                                    onPress={() => router.replace("/")}
                                >
                                    <Text style={loginStyle.esqueciSenha}>
                                        Esqueci minha senha
                                    </Text>
                                </Pressable>

                            </View>

                        </View>

                    </SafeAreaView>

                </ImageBackground>

            </ImageBackground>

        </View>
    );
}