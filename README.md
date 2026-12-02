# Bat-Sinal

Aplicativo mobile demonstrativo desenvolvido em React Native. A interface permite acionar e desligar o Bat-Sinal, acompanhar o status de Gotham e ver o emblema animado enquanto o sinal está ativo.

O visual usa uma identidade em preto, grafite e laranja, inspirada na imagem de referência.

> A interação é apenas visual: o app não envia alertas nem aciona dispositivos externos.

## Funcionalidades

- Alternar o Bat-Sinal entre ligado e desligado.
- Atualizar o status e as mensagens da tela conforme o estado do sinal.
- Animar o emblema enquanto o sinal está ativo.
- Usar a logo do projeto no ícone do app, na tela de abertura e na tela inicial.

## Tecnologias

- React Native
- Expo
- TypeScript
- React Native Animated

## Pré-requisitos

- Node.js e npm.
- Expo Go em um dispositivo ou um emulador Android/iOS.
- Para executar em emuladores nativos, Android Studio (Android) ou macOS com Xcode (iOS).

## Como executar

Instale as dependências:

```bash
npm install
```

Inicie o Expo:

```bash
npm start
```

Escaneie o QR code com o Expo Go. Também é possível iniciar um emulador com:

```bash
npm run android
npm run ios
```

O comando para iOS requer macOS e Xcode.

O ícone e a tela de abertura são configurações nativas. Para visualizá-los, gere e instale um build Android ou iOS; no Expo Go, o ícone e a abertura pertencem ao próprio Expo Go.

## Verificação de tipos

```bash
npm run typecheck
```

## Estrutura do projeto

```text
.
├── assets/
│   └── logo.png
├── src/
│   ├── components/
│   │   ├── BatSignalButton.styles.ts
│   │   └── BatSignalButton.tsx
│   └── screens/
│       ├── HomeScreen.styles.ts
│       └── HomeScreen.tsx
├── App.tsx
├── app.json
├── package.json
└── tsconfig.json
```
