# Configuração do Firebase para Hospedagem Governamental

## 1. Criar projeto no Firebase Console

1. Acesse [Firebase Console](https://console.firebase.google.com/)
2. Clique em "Adicionar projeto"
3. Digite o nome do projeto (ex: "painel-sancoes-roraima")
4. Siga os passos para criar o projeto

## 2. Configurar Firestore Database

1. No console do Firebase, vá para "Firestore Database"
2. Clique em "Create database"
3. Escolha "Start in test mode" (para desenvolvimento)
4. Escolha a localização mais próxima (ex: us-central1)
5. Clique em "Done"

## 3. Configurar Regras do Firestore (Acesso Público)

No Firestore, vá para "Rules" e configure para acesso público:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /sancoes/{document} {
      allow read: if true;  // Permite leitura pública
      allow write: if false; // Bloqueia escrita pública
    }
  }
}
```

## 4. Obter Configuração

1. No console do Firebase, clique na engrenagem (⚙️) ao lado de "Project Overview"
2. Selecione "Project settings"
3. Role para baixo até "Your apps"
4. Clique no ícone da web (</>)
5. Digite um nome para o app (ex: "painel-sancoes")
6. Clique em "Register app"
7. Copie a configuração

## 5. Configurar no Projeto

1. Atualize o arquivo `src/config/firebase.ts` com suas credenciais:

```typescript
const firebaseConfig = {
  apiKey: "sua-api-key-aqui",
  authDomain: "seu-projeto.firebaseapp.com",
  projectId: "seu-projeto-id",
  storageBucket: "seu-projeto.appspot.com",
  messagingSenderId: "123456789",
  appId: "seu-app-id"
};
```

## 6. Importar Dados CSV para o Firestore

Para importar os dados do CSV para o Firestore:

1. Execute a aplicação: `npm run dev`
2. Abra o console do navegador (F12)
3. Execute no console:
```javascript
// Primeiro, carregue os dados do CSV
const response = await fetch('/sancoes.csv');
const csvText = await response.text();
const blob = new Blob([csvText], { type: 'text/csv' });
const file = new File([blob], 'sancoes.csv', { type: 'text/csv' });

// Parse do CSV
import { CSVService } from './src/services/csvService';
const sancoes = await CSVService.parseCSV(file);

// Importar para o Firestore
import { FirebaseService } from './src/services/firebaseService';
await FirebaseService.importCSVData(sancoes);
```

## 7. Testar

1. Execute `npm run dev`
2. Acesse a aplicação
3. Verifique se os dados estão sendo carregados do Firestore

## 8. Hospedagem no Firebase Hosting

Para fazer deploy no Firebase Hosting:

1. Instale o Firebase CLI: `npm install -g firebase-tools`
2. Faça login: `firebase login`
3. Inicialize o projeto: `firebase init hosting`
4. Configure:
   - Public directory: `dist`
   - Single-page app: `Yes`
   - Overwrite index.html: `No`
5. Build do projeto: `npm run build`
6. Deploy: `firebase deploy`

## 9. Configuração de Domínio Personalizado (Opcional)

1. No Firebase Console, vá para "Hosting"
2. Clique em "Add custom domain"
3. Siga as instruções para configurar DNS

## 10. Segurança

Para produção, considere:
- Configurar regras mais restritivas no Firestore
- Implementar rate limiting
- Configurar CORS adequadamente
- Usar HTTPS obrigatório
