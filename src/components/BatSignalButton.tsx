import { Pressable, Text } from 'react-native';

import { styles } from './BatSignalButton.styles';

interface BatSignalButtonProps {
  label: string;
  onPress: () => void;
  accessibilityLabel?: string;
}

export default function BatSignalButton({
  label,
  onPress,
  accessibilityLabel = label,
}: BatSignalButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        pressed && styles.buttonPressed,
      ]}
    >
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}
