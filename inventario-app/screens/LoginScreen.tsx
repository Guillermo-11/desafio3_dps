import { View, Text, TextInput, Button, Alert } from 'react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function LoginScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [cargando, setCargando] = useState(false);
  const router = useRouter();

  const handleLogin = async () => {
    setCargando(true);

    // try {
    //   const response = await axios.post('http://192.168.1.191:3000/login', {
    //     username: username,
    //     password: password
    //   }, {
    //     headers: {
    //       'Content-Type': 'application/json'
    //     }
    //   });

    //   const { token } = response.data;

    //   if (token) {
    //     localStorage.setItem('token', token);
    //     router.push('/home');
    //   }
    // } catch (error) {
    //   Alert.alert('Error', 'Usuario o contraseña incorrecta');
    // } finally {
    //   setCargando(false);
    // }

    try {
      const response = await axios.post('http://192.168.1.191:3000/login', {
        username: username,
        password: password
      });

      const { token } = response.data;

      if (token) {
        await AsyncStorage.setItem('token', token);
        router.push('./home');
      }
    } catch (error) {
      Alert.alert('Error', 'Usuario o contraseña incorrecta');
    } finally {
      setCargando(false); // Oculta el estado de carga
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
      <Text>Usuario:</Text>
      <TextInput
        value={username}
        onChangeText={setUsername}
        style={{ borderWidth: 1, marginBottom: 10, padding: 5 }}
      />
      <Text>Contraseña:</Text>
      <TextInput
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={{ borderWidth: 1, marginBottom: 20, padding: 5 }}
      />
      <Button
        title={cargando ? 'Cargando...' : 'Iniciar Sesión'}
        onPress={handleLogin}
        disabled={cargando}
      />
    </View>
  );
}
