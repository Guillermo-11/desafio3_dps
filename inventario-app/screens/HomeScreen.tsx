// screens/HomeScreen.tsx
import React, { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet, ActivityIndicator } from "react-native";
import axios from "axios";

// Pega aquí el token que obtuviste de /login
const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6ImFkbWluIiwiaWF0IjoxNzU5ODE5MjIxLCJleHAiOjE3NTk4MjY0MjF9.gzz6VZMZBv0T0qNNZXHE81W7uo3fNy5UBCkDX0W1pwk"; 

interface Producto {
  id: string;
  nombre: string;
  cantidad: number;
}

export default function HomeScreen() {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    axios
      .get("http://192.168.3.11:3000/productos", {
        headers: { Authorization: `Bearer ${TOKEN}` },
      })
      .then((res) => {
        setProductos(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log("Error Axios:", err.message);
        setError(err.message);
        setLoading(false);
      });
  }, []);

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
