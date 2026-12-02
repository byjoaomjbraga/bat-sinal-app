import { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Image,
  SafeAreaView,
  Text,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

import BatSignalButton from '../components/BatSignalButton';
import { styles } from './HomeScreen.styles';

const batLogo = require('../../assets/logo.png');

export default function HomeScreen() {
  const [isActive, setIsActive] = useState(false);
  const pulse = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!isActive) {
      pulse.setValue(0);
      return;
    }

    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1,
          duration: 950,
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 0,
          duration: 950,
          useNativeDriver: true,
        }),
      ]),
    );

    animation.start();
    return () => animation.stop();
  }, [isActive, pulse]);

  const emblemAnimation = {
    opacity: pulse.interpolate({
      inputRange: [0, 1],
      outputRange: [0.68, 1],
    }),
    transform: [
      {
        scale: pulse.interpolate({
          inputRange: [0, 1],
          outputRange: [0.94, 1.04],
        }),
      },
    ],
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.screen}>
        <View style={styles.header}>
          <Text style={styles.eyebrow}>GOTHAM CITY · CENTRAL DE OPERAÇÕES</Text>
          <Text style={styles.title}>BAT-SINAL</Text>
          <Text style={styles.subtitle}>Uma luz na escuridão.</Text>
        </View>

        <View style={styles.projection}>
          <View
            style={[
              styles.outerHalo,
              isActive && styles.outerHaloActive,
            ]}
          />
          <View
            style={[
              styles.innerHalo,
              isActive && styles.innerHaloActive,
            ]}
          />
          <View
            style={[
              styles.emblemFrame,
              isActive && styles.emblemFrameActive,
            ]}
          >
            <Animated.View style={emblemAnimation}>
              <Image
                source={batLogo}
                style={styles.emblem}
                resizeMode="contain"
                accessibilityLabel="Logo do Bat-Sinal"
              />
            </Animated.View>
          </View>
        </View>

        <View style={styles.controls}>
          <View style={styles.statusRow}>
            <View
              style={[
                styles.statusDot,
                isActive && styles.statusDotActive,
              ]}
            />
            <Text style={styles.statusText}>
              {isActive ? 'SINAL ATIVO · GOTHAM' : 'AGUARDANDO CHAMADO'}
            </Text>
          </View>

          <BatSignalButton
            active={isActive}
            onPress={() => setIsActive((active) => !active)}
          />

          <Text style={styles.helperText}>
            {isActive
              ? 'O símbolo está brilhando no céu da cidade.'
              : 'Acione o sinal para chamar o Cavaleiro das Trevas.'}
          </Text>
        </View>

        <Text style={styles.footer}>VIGILÂNCIA ATIVA · GOTHAM, DESDE 1939</Text>
      </View>
      <StatusBar style="light" />
    </SafeAreaView>
  );
}
