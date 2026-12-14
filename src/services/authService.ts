import { Platform } from "react-native";
import * as SecureStore from "expo-secure-store";

const CHAVE_TOKEN = "barista_token";

// Armazenar o token
export async function salvarToken(token: string) {

    if (Platform.OS === "web") {

        localStorage.setItem(CHAVE_TOKEN, token);

    } else {

        await SecureStore.setItemAsync(
            CHAVE_TOKEN,
            token
        );

    }
}

// Recuperar o token
export async function buscarToken() {

    if (Platform.OS === "web") {

        return localStorage.getItem(CHAVE_TOKEN);

    } else {

        return await SecureStore.getItemAsync(CHAVE_TOKEN);

    }
}

// Remover o token
export async function removerToken() {

    if (Platform.OS === "web") {

        localStorage.removeItem(CHAVE_TOKEN);

    } else {

        await SecureStore.deleteItemAsync(CHAVE_TOKEN);

    }
}