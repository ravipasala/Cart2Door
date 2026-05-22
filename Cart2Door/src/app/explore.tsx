import { StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';

export default function Explore() {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <Text style={styles.text}>👋 Nothing here yet!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F5F8FF',
  },
  text: {
    fontSize: 20,
    color: '#278BF5',
  },
});