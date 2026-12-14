import { StyleSheet } from "react-native";

import { cor, fonte, tamanho } from "./variaveis";

export const mesaIdentificadaStyle = StyleSheet.create({


    // Botão voltar
    btnVoltar: {
        position: "absolute",
        top: 0,
        left: 0,
        zIndex: 10,
    },

    setaVoltar: {
        width: 70,
        height: 70,
    },

    // Cabeçalho
    logo: {
        marginTop: 50,
        marginBottom: 50,
    },

    subtitulo: {
        marginTop: 25,
        textAlign: "center",
    },

    // Card da mesa
    cardMesa: {
        width: "85%",
        alignSelf: "center",
        backgroundColor: cor.marrom,
        borderWidth: 2,
        borderColor: cor.caramelo,
        borderRadius: 20,
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: 10,
        paddingHorizontal: 10,
        gap: 10,
    },

    iconeConfirmacao: {
        width: 100,
        height: 100,
    },

    numeroMesa: {
        fontSize: 40,
        fontFamily: fonte.principal,
        color: cor.caramelo,
        textAlign: "center",
    },

    textoAtendimento: {
        color: cor.branco,
        fontSize: 15,
        textAlign: "center",
        fontFamily: fonte.principal,
    },

    // Card informativo
    cardInformativo: {
        width: "85%",
        alignSelf: "center",
        backgroundColor: cor.marrom,
        borderWidth: 2,
        borderColor: cor.caramelo,
        borderRadius: 25,
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 12,
        paddingHorizontal: 15,
    },

    areaIcone: {
        width: "30%",
        alignItems: "center",
        justifyContent: "center",
    },

    iconeClientes: {
        width: 80,
        height: 80,
        tintColor: cor.caramelo,
    },

    divisor: {
        width: 2,
        height: 80,
        backgroundColor: cor.caramelo,
        marginHorizontal: 10,
    },

    areaTexto: {
        flex: 1,
        justifyContent: "center",
    },

    textoInformativo: {
        color: cor.branco,
        fontSize: 15,
        textAlign: "center",
        fontFamily: fonte.principal
    },

    // Botão continuar
    btnContinuar: {
        backgroundColor: cor.caramelo,
        borderColor: cor.caramelo,
        width: 300,
        height: 50,
        maxHeight: 50,
        minHeight: 50,
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "row",
        marginBottom: 50,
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

});
