import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  button: {
    width: '100%',
    minHeight: 58,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#FF9018',
    backgroundColor: '#FF9018',
  },
  buttonActive: {
    backgroundColor: 'transparent',
  },
  buttonPressed: {
    opacity: 0.78,
  },
  label: {
    color: '#141414',
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 1.4,
  },
  labelActive: {
    color: '#FF9018',
  },
});
