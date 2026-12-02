import { useState } from 'react';
import { Image, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BatSignalButton from '../components/BatSignalButton';
import ContactFormScreen from './ContactFormScreen';
import { styles } from './HomeScreen.styles';
import { StatusBar } from 'expo-status-bar';
import { NavigationBar } from 'expo-navigation-bar';

const batLogo = require('../../assets/logo.png');

export default function HomeScreen() {
  const [isFormVisible, setIsFormVisible] = useState(false);

  if (isFormVisible) {
    return <ContactFormScreen onBack={() => setIsFormVisible(false)} />;
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar  style="dark" />
      <NavigationBar  style="dark" />
      <View style={styles.screen}>
        <View style={styles.content}>
          <View style={styles.logoBadge}>
            <Image
              source={batLogo}
              style={styles.logo}
              resizeMode="contain"
              accessibilityLabel="Logo do Bat-Sinal"
            />
          </View>

          <View style={styles.buttonContainer}>
            <BatSignalButton
              label="ATIVAR BAT-SINAL"
              accessibilityLabel="Abrir formulário para ativar o Bat-Sinal"
              onPress={() => setIsFormVisible(true)}
            />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
