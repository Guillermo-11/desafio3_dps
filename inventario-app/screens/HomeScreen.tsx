import React, { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet, ActivityIndicator, Alert, Button } from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import axios from "axios";
import { useCameraPermissions } from "expo-camera";  // Importa el hook de permisos

interface Producto {
  id: string;
  nombre: string;
  cantidad: number;
}

export default function HomeScreen() {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [permissions, requestPermission] = useCameraPermissions(); // Hook para permisos de la cámara
  const router = useRouter();

  useEffect(() => {
    const fetchProductos = async () => {
      try {
        const token = await AsyncStorage.getItem('token');
        if (!token) {
          router.replace('/login');
          return;
        }
        const res = await axios.get("http://192.168.1.191:3000/productos", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setProductos(res.data);
      } catch (err: any) {
        console.log("Error Axios: ", err.message);
        setError(err.message || 'Error desconocido');
      } finally {
        setLoading(false);
      }
    };
    fetchProductos();
  }, []);

  // Función para pedir permisos de la cámara antes de navegar
  const handleScanButtonPress = async () => {
    if (permissions?.granted) {
      router.push("./scan");
    } else {
      const permissionResponse = await requestPermission();
      if (permissionResponse.granted) {
        router.push("./scan");
      } else {
        Alert.alert(
          "Permiso requerido",
          "Para escanear el código QR necesitamos acceso a tu cámara."
        );
      }
    }
  };

  if (loading) return <ActivityIndicator style={styles.center} size="large" />;

  if (error)
    return (
      <View style={styles.center}>
        <Text>Error: {error}</Text>
      </View>
    );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lista de Productos</Text>
      <FlatList
        data={productos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.name}>{item.nombre}</Text>
            <Text style={styles.qty}>Cantidad: {item.cantidad}</Text>
          </View>
        )}
      />

      <Button
        title="Escanear código QR"
        onPress={handleScanButtonPress}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  item: { padding: 15, borderBottomWidth: 1, borderColor: "#ccc" },
  name: { fontSize: 18 },
  qty: { fontSize: 16, color: "gray" },
});