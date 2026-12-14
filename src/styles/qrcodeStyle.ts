import { StyleSheet } from "react-native";

import { cor, fonte, tamanho } from "./variaveis";

export const qrcodeStyle = StyleSheet.create({
    logo: {
        marginTop: 50,
        marginBottom: 50,
    },
    subtitulo: {
        marginTop: 35,
    },
    containerCamera:{
        flex: 1,
        alignItems: "center",
        marginTop: 45,
    },
    areaCamera:{
        width: 250,
        height: 250,
        maxHeight: 250,
        borderColor: cor.caramelo,
        borderRadius: 20,
        borderWidth: 2,
        backgroundColor: cor.marrom,
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
    imagemCamera:{
        width: "96%",
        height: "96%",
    },
    textoCamera:{
        fontSize: 12,
        fontFamily: fonte.principal,
        color: cor.branco,
        marginVertical: 10,
    },
    iconeCamera:{
        width: 30,
        height: 30,
    },

    btnScannear: {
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