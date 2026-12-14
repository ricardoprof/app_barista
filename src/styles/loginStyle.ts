import { StyleSheet } from "react-native";

import { cor, fonte, tamanho } from "./variaveis";

export const loginStyle = StyleSheet.create({

    // Cabeçalho
    logo: {
        marginTop: 50,
        marginBottom: 50,
    },
    subtitulo: {
        marginTop: 25,
        textAlign: "center",
    },
    // Formulário
    formulario: {
        width: "85%",
        alignSelf: "center",
        alignItems: "center",
        gap: 20,
        marginBottom: 150,
    },
    // Área dos campos
    campo: {
        width: "100%",
        height: 55,
        backgroundColor: cor.marrom,
        borderWidth: 2,
        borderColor: cor.caramelo,
        borderRadius: 12,
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 10,
    },
    // Ícones dos campos
    iconeCampo: {
        width: 35,
        height: 35,
        marginRight: 8,
    },
    // TextInput
    input: {
        flex: 1,
        height: "100%",
        color: cor.branco,
        fontSize: 16,
        fontFamily: fonte.principal,
    },
    // Mensagem de erro
    mensagemErro: {
        width: "100%",
        color: cor.vermelho,
        borderRadius: 10,
        letterSpacing: 1,
        padding: 5,
        fontSize: 14,
        fontFamily: fonte.principal,
        textAlign: "center",
    },

    // Botão Entrar
    btnEntrar: {
        width: "100%",
        height: 50,
        minHeight: 50,
        maxHeight: 50,
        backgroundColor: cor.caramelo,
        borderColor: cor.caramelo,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
    },

    btnTexto: {
        fontSize: tamanho.botao,
        fontFamily: fonte.principal,
        color: cor.marrom,
    },

    btnImagem: {
        width: 40,
        height: 40,
    },

    // Separador OU
    separador: {
        color: cor.branco,
        fontFamily: fonte.principal,
        fontSize: 28,
        textAlign: "center",
    },

    // Botão Criar Conta
    btnCriarConta: {
        width: "85%",
        height: 50,
        backgroundColor: cor.marrom,
        borderWidth: 2,
        borderColor: cor.caramelo,
        borderRadius: 12,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
    },

    iconeCriarConta: {
        width: 35,
        height: 35,
    },

    textoCriarConta: {
        color: cor.branco,
        fontSize: 20,
        fontFamily: fonte.principal,
    },

    // Esqueci minha senha
    esqueciSenha: {
        color: cor.caramelo,
        fontSize: 20,
        fontFamily: fonte.principal,
        textDecorationLine: "underline",
        textAlign: "center",
    },

});