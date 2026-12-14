import { StyleSheet } from "react-native";

import { cor, fonte, tamanho } from "./variaveis";

export const indexStyle = StyleSheet.create({
  logo:{
    marginTop: 100,
    marginBottom: 50,
  },
  subtitulo:{
    marginTop: 35,
  },
  btnComecar:{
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
  btnTexto:{
    fontSize: tamanho.botao,
    fontFamily: fonte.principal,
    color: cor.marrom,
  },
  btnImagem:{
    width: 40,
    height: 40,
  },
});
