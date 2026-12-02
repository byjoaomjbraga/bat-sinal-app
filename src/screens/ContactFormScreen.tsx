import { useState } from 'react';
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';

import BatSignalButton from '../components/BatSignalButton';
import { styles } from './ContactFormScreen.styles';

const batLogo = require('../../assets/logo.png');

interface ContactFormScreenProps {
  onBack: () => void;
}

export default function ContactFormScreen({
  onBack,
}: ContactFormScreenProps) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [currentLocation, setCurrentLocation] = useState('');
  const [observation, setObservation] = useState('');

  const handleSubmit = () => {
    if (
      [name, contact, currentLocation, observation].some(
        (value) => !value.trim(),
      )
    ) {
      Alert.alert('Campos obrigatórios', 'Preencha todos os campos do chamado.');
      return;
    }

    Alert.alert(
      'Chamado preparado',
      'Esta demonstração não envia dados para um serviço externo.',
      [{ text: 'OK', onPress: onBack }],
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <KeyboardAvoidingView
        style={styles.keyboardAvoiding}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardDismissMode={Platform.OS === 'ios' ? 'interactive' : 'on-drag'}
          keyboardShouldPersistTaps="handled"
        >
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Voltar para a tela inicial"
            onPress={onBack}
            style={styles.logoButton}
          >
            <Image
              source={batLogo}
              style={styles.logo}
              resizeMode="contain"
              accessibilityLabel="Logo do Bat-Sinal"
            />
          </Pressable>

          <View style={styles.form}>
            <TextInput
              accessibilityLabel="Nome"
              autoCapitalize="words"
              onChangeText={setName}
              placeholder="Seu nome"
              placeholderTextColor="#858585"
              returnKeyType="next"
              style={[styles.input, styles.firstInput]}
              value={name}
            />

            <View style={styles.field}>
              <Text style={styles.fieldLabel}>Contato</Text>
              <TextInput
                accessibilityLabel="Telefone para contato"
                autoCapitalize="none"
                keyboardType="phone-pad"
                onChangeText={setContact}
                placeholder="Telefone para contato"
                placeholderTextColor="#858585"
                returnKeyType="next"
                style={styles.input}
                value={contact}
              />
              <Text style={styles.hint}>
                Informe um telefone para contato.
              </Text>
            </View>

            <TextInput
              accessibilityLabel="Localização atual"
              multiline
              onChangeText={setCurrentLocation}
              placeholder="Informe sua localização atual..."
              placeholderTextColor="#858585"
              style={[styles.input, styles.textArea, styles.description]}
              textAlignVertical="top"
              value={currentLocation}
            />

            <View style={styles.field}>
              <Text style={styles.fieldLabel}>Observação</Text>
              <TextInput
                accessibilityLabel="Observação do chamado"
                multiline
                onChangeText={setObservation}
                placeholder="Descreva como podemos ajudar..."
                placeholderTextColor="#858585"
                style={[styles.input, styles.textArea]}
                textAlignVertical="top"
                value={observation}
              />
              <Text style={styles.hint}>
                Inclua outros detalhes importantes.
              </Text>
            </View>
          </View>

          <BatSignalButton label="Enviar" onPress={handleSubmit} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
