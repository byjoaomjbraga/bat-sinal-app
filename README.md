# Bat-Sinal

> Projeto desenvolvido como entrega do desafio **[Recrie um app de Bat-Sinal](https://web.dio.me/lab/desafio-do-bat-sinal-1/learning/6d0df5dc-0f1b-4ee2-add6-a5e34a44dea8)**, da formação **[React Native Developer da DIO](https://web.dio.me/track/formacao-react-native-developer)**.

Esta solução recria a interface mobile do desafio com React Native e Expo. O fluxo inclui uma tela inicial para abrir o chamado e um formulário para informar contato, localização e observações.

O visual usa tema claro com identidade monocromática em preto e branco.

> O formulário é demonstrativo: não envia nem armazena dados e não aciona dispositivos externos.

## Capturas de tela

<table>
  <tr>
    <td align="center">
      <strong>Tela inicial</strong><br />
      <img src=".github/tela1.jpg" alt="Tela inicial do app Bat-Sinal" width="280" />
    </td>
    <td align="center">
      <strong>Formulário de contato</strong><br />
      <img src=".github/tela2.jpg" alt="Formulário de contato do app Bat-Sinal" width="280" />
    </td>
  </tr>
</table>

## Funcionalidades

- Tela inicial com a logo e o botão para iniciar um chamado.
- Formulário com nome, telefone para contato, localização atual e observação.
- Validação dos campos obrigatórios e retorno visual ao enviar.
- Usar a logo do projeto no ícone do app, na tela de abertura e na tela inicial.

## Tecnologias

- React Native
- Expo
- TypeScript
- React Native TextInput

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
│       ├── ContactFormScreen.styles.ts
│       ├── ContactFormScreen.tsx
│       ├── HomeScreen.styles.ts
│       └── HomeScreen.tsx
├── .github/
│   ├── tela1.jpg
│   └── tela2.jpg
├── App.tsx
├── app.json
├── package.json
└── tsconfig.json
```
