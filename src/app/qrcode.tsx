import { useState, useRef } from "react";

import { Text, View, ImageBackground, Image, Pressable, Alert, Platform } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { qrcodeStyle } from "@/styles/qrcodeStyle";
import { globalStyle } from "@/styles/globalStyle";
import { router } from "expo-router";

import { CameraView, useCameraPermissions, BarcodeScanningResult } from "expo-camera";

export default function Qrcode() {

  const [cameraAtiva, setCameraAtiva] = useState(false);
  const [permissao, setPermissao] = useCameraPermissions();
  const leituraRealizada = useRef(false);

  async function ativarCamera() {
    // Simulação para testes no navegador
    if (Platform.OS === "web") {

        identificarMesa("MESA_01");

        return;
    }

    // Verificação da permissão da câmera
    if (!permissao?.granted) {
      const resultado = await setPermissao();
      if (!resultado.granted) {
        Alert.alert("ATENÇÃO", "Permita o acesso à câmera do celular.");
        return;
      }
    }
    leituraRealizada.current = false;
    setCameraAtiva(true);
  };

  function identificarMesa(codigoMesa: string) {

    console.log("Mesa identificada:", codigoMesa);

    router.push({
      pathname: "/mesaIdentificada",
      params: {
        mesa: codigoMesa
      }
    });

  }

  function lerQrCode(resultado: BarcodeScanningResult) {
    if (leituraRealizada.current) {
      return;
    }
    leituraRealizada.current = true;

    console.log("QR Code lido: ", resultado.data);

    setCameraAtiva(false);
    identificarMesa(resultado.data);
  };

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
              <View>
                <Image
                  source={require("../../assets/images/logo.png")}
                  style={[globalStyle.logo, qrcodeStyle.logo]}
                />
                <Text style={globalStyle.titulo}>
                  Ler <Text style={globalStyle.spanTitulo}>QR Code</Text>
                </Text>
                <Text style={[globalStyle.subtitulo, qrcodeStyle.subtitulo]}>Aponte a câmera para o QR Code da sua {"\n"}mesa para iniciar o atendimento</Text>
              </View>

              {/* Área específica da câmera */}
              <View style={qrcodeStyle.containerCamera}>
                <View style={qrcodeStyle.areaCamera}>

                  {cameraAtiva ? (

                    <CameraView
                      style={qrcodeStyle.imagemCamera}
                      facing="back"
                      barcodeScannerSettings={{
                        barcodeTypes: ["qr"]
                      }}
                      onBarcodeScanned={lerQrCode}
                    />

                  ) : (

                    <Image
                      source={require("../../assets/images/icones/qr_e_mesa/branco/scanner.png")}
                      style={qrcodeStyle.imagemCamera}
                      resizeMode="contain"
                    />

                  )}



                </View>
                <Text style={qrcodeStyle.textoCamera}>
                  Permita o uso da câmera para realizar a leitura
                </Text>
                <Image
                  source={require("../../assets/images/icones/qr_e_mesa/caramelo/scanner.png")}
                  style={qrcodeStyle.iconeCamera}
                  resizeMode="contain"
                />
              </View>

              <Pressable
                style={[globalStyle.button, qrcodeStyle.btnScannear]}
                onPress={ativarCamera}
                disabled={cameraAtiva}
              >
                <Text style={qrcodeStyle.btnTexto}>{cameraAtiva ? "Escaneando..." : "Scannear"}</Text>
                <Image
                  source={require("../../assets/images/icones/qr_e_mesa/marrom_escuro/scanner.png")}
                  style={qrcodeStyle.btnImagem}
                />
              </Pressable>
            </View>
          </SafeAreaView>
        </ImageBackground>
      </ImageBackground>
    </View>
  );
}

