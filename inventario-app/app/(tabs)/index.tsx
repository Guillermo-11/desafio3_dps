import { View, Text, Button } from 'react-native';
import { useRouter } from 'expo-router';

export default function Index() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 20 }}>Bienvenido a la App</Text>
      <Button title="Ir a Home" onPress={() => router.push('/explore')} />
    </View>
  );
}
