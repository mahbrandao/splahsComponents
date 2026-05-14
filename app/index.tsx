import { StatusBar } from 'expo-status-bar';
import { View, Image } from 'react-native';
import styles from './css/style';
import { router } from 'expo-router';
import { useEffect } from 'react';

export default function App() {
  useEffect(() => {
    const timer = setTimeout(() => {
      router.navigate('login');
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Image
        source={require("../assets/splash-icon.png")}
        style={{ width: 300, height: 300 }}
      />
      <StatusBar style="auto" />
    </View>
  );
}