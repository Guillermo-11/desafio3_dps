import React, { useEffect, useState } from "react";
import { View, Text, Button, StyleSheet, Alert } from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_URL } from "../config/config";
import axios from "axios";

export default function ProductDetailScreen() {
  const router = useRouter();
  const [product, setProduct] = useState<any>(null); // Para almacenar los datos del producto

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const id = await AsyncStorage.getItem('id');
        const token = await AsyncStorage.getItem('token');
        if (!id || !token) {
          Alert.alert("Error", "Faltan datos para consultar el producto.");
          return;
        }
        const response = await axios.get(`${API_URL}/productos/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setProduct(response.data);  // Almacenar el producto en el estado
      } catch (err) {
        Alert.alert("Error", "No se pudo obtener los detalles del producto.");
        console.error(err);
      }
    };
    fetchProduct();
  }, []);

  const handleDecreaseStock = async () => {
    if (product) {
      if (product.cantidad <= 0) {
        Alert.alert("Atención", "No puedes disminuir más el stock.");
        return;
      }
      const updatedQuantity = product.cantidad - 1;

      try {
        const token = await AsyncStorage.getItem('token');
        if (!token) {
          Alert.alert("Error", "No se encontró el token de autenticación.");
          return;
        }
        // Realizamos una petición PUT para actualizar el stock
        const response = await axios.put(
          `${API_URL}/productos/${product.id}`,
          { cantidad: updatedQuantity },
          { headers: { Authorization: `Bearer ${token}` } }
        );

        if (response.status === 200) {
          Alert.alert("Éxito", "La cantidad del producto ha sido actualizada.");
          setProduct(response.data); // Actualiza el producto con la nueva cantidad
        }
      } catch (err) {
        Alert.alert("Error", "No se pudo actualizar la cantidad del producto.");
        console.error(err);
      }
    }
  };

  const handleGoBack = () => {
    router.push('./home');  // Regresa a la pantalla principal (HomeScreen)
  };

  if (!product) {
    return <Text>Cargando...</Text>;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{product.nombre}</Text>
      <Text style={styles.productText}>Cantidad en stock: {product.cantidad}</Text>
      <View style={{ flexDirection: "column", justifyContent: "space-between", width: "80%" }}>
        <Button title="Disminuir Stock" onPress={handleDecreaseStock}/>
        <Button title="Regresar a Home" onPress={handleGoBack} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  productText: { fontSize: 18, marginVertical: 10 },
});