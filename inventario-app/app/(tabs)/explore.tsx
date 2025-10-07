import { View, Text, Button } from 'react-native';
import { useRouter } from 'expo-router';

export default function Explore() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 20 }}>Pantalla de Home / Productos</Text>
      
        <Button title="Ir a login" onPress={() => router.push('/login')} />
    </View>
  );
}
