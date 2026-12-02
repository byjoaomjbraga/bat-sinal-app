import { Pressable, Text } from 'react-native';

import { styles } from './BatSignalButton.styles';

interface BatSignalButtonProps {
  active: boolean;
  onPress: () => void;
}

export default function BatSignalButton({
  active,
  onPress,
}: BatSignalButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={active ? 'Desligar o Bat-Sinal' : 'Acionar o Bat-Sinal'}
      accessibilityState={{ selected: active }}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        active && styles.buttonActive,
        pressed && styles.buttonPressed,
      ]}
    >
      <Text style={[styles.label, active && styles.labelActive]}>
        {active ? 'DESLIGAR O SINAL' : 'ACIONAR O BAT-SINAL'}
      </Text>
    </Pressable>
  );
}
