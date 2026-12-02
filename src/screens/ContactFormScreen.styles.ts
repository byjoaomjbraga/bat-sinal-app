import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  keyboardAvoiding: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 30,
    paddingTop: 28,
    paddingBottom: 24,
  },
  logoButton: {
    width: 104,
    height: 104,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  logo: {
    width: 96,
    height: 96,
  },
  form: {
    flex: 1,
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  firstInput: {
    marginBottom: 0,
  },
  field: {
    marginBottom: 0,
  },
  fieldLabel: {
    color: '#111111',
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 5,
  },
  input: {
    minHeight: 44,
    borderWidth: 1.5,
    borderColor: '#222222',
    borderRadius: 6,
    backgroundColor: '#F7F7F7',
    color: '#111111',
    fontSize: 14,
    paddingHorizontal: 10,
    paddingVertical: 9,
  },
  textArea: {
    minHeight: 104,
    paddingTop: 10,
  },
  description: {
    marginBottom: 0,
  },
  hint: {
    color: '#444444',
    fontSize: 11,
    lineHeight: 15,
    marginTop: 4,
  },
});
