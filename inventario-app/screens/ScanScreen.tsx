import React, { useState } from "react";
import { StyleSheet, View, Text, Button, Alert } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import { useRouter } from "expo-router";
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from "axios";

export default function ScanScreen() {
  const [permissions, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const router = useRouter();

  const handleScan = async ({ data }: { data: string }) => {
    if (!scanned) {
      setScanned(true);
      
      // Muestra una alerta con el código escaneado
      Alert.alert("Código QR escaneado", `ID Producto: ${data}`);

      try {
        await AsyncStorage.setItem('id', data);

        // Redirige a la pantalla de detalles del producto
        router.push(`./producto`);
      } catch (err) {
        Alert.alert("Error", "No se pudo obtener el producto.");
      }
    }
  };

  return (
    <View style={styles.container}>
      {/* Cámara con fondo completo */}
      <CameraView
        style={styles.cameraContainer}
        facing="back"
        onBarcodeScanned={handleScan}  // Llamamos a la función de escaneo
      />

      {/* Recuadro central para indicar el área de escaneo */}
      <View style={styles.overlay}>
        <View style={styles.scanArea}>
          <Text style={styles.instructionText}>Escanea el código QR aquí</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000", justifyContent: "center", alignItems: "center" },
  cameraContainer: {
    flex: 1, // Asegura que ocupe todo el espacio disponible
    position: "absolute", // Hace que la cámara se quede como fondo
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1, // Asegura que el recuadro esté por encima de la cámara
  },
  scanArea: {
    width: 250,
    height: 250,
    borderWidth: 3,
    borderColor: "#00FF00", // Bordes verdes
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)", // Fondo oscuro con transparencia
  },
  instructionText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  permissionContainer: {
    position: "absolute",
    bottom: 40,
    left: 0,
    right: 0,
    justifyContent: "center",
    alignItems: "center",
  },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20, textAlign: "center", color: '#fff' },
});