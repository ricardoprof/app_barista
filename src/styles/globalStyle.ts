import { StyleSheet } from "react-native";

import { cor, fonte, tamanho } from "./variaveis";

export const globalStyle = StyleSheet.create({
    tela: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: cor.marrom,
        width: "100%",
    },
    background: {
        width: "100%",
        height: "100%",
        maxWidth: 430,
    },
    safearea:{
        flex: 1,
        alignItems: "center",
    },
    conteudo:{
        width: "100%",
        flex: 1,
        alignItems: "center",
        justifyContent: "space-between",
    },
    conteudo2:{
        width: "95%",
        flex: 1,
        alignItems: "center",
        justifyContent: "space-between",
    },
    logo:{
        width: 300,
        height: 150,
    },
    titulo:{
        color: cor.branco,
        fontSize: tamanho.titulo,
        fontFamily: fonte.principal,
        textAlign: "center",
    },
    spanTitulo:{
        color: cor.caramelo,
    },
    subtitulo:{
        color: cor.branco,
        fontSize: tamanho.subtitulo,
        fontFamily: fonte.principal,
        textAlign: "center",
    },
    button:{
        borderRadius: 10,
        borderWidth: 2,
    }
});