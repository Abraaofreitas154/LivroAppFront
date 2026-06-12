# 📱 Frontend — App de Livros

Aplicativo mobile de cadastro de livros (CRUD) feito com React Native + Expo.

## Pré-requisito

O backend (`backend-livros`) precisa estar rodando antes de abrir o app.

## Instalação

```bash
npm install
```

## Executar

```bash
npx expo start
```

Vai abrir um QR Code no terminal:
- Escaneie com o app **Expo Go** (Android/iOS) para testar no celular
- Pressione `w` para abrir no navegador
- Pressione `a` para abrir no emulador Android
- Pressione `i` para abrir no simulador iOS (apenas Mac)

## ⚠️ Configuração de IP (importante!)

No arquivo `App.js`, a constante `API_URL` define o endereço do backend:

```js
const API_URL = 'http://localhost:3000/livros';
```

- **Web ou iOS Simulator**: `localhost` geralmente funciona
- **Emulador Android**: troque para `http://10.0.2.2:3000/livros`
- **Celular físico (Expo Go)**: troque `localhost` pelo IP da sua máquina na rede local, ex: `http://192.168.1.10:3000/livros`

Para descobrir seu IP:
- Windows: `ipconfig`
- Mac/Linux: `ifconfig`

## Funcionalidades

- ✅ Listar livros (GET)
- ✅ Cadastrar livro (POST)
- ✅ Editar livro (PUT)
- ✅ Excluir livro com confirmação (DELETE)
