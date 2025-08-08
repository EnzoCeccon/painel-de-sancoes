import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Configuração do Firebase - painel-sancoes-roraima
const firebaseConfig = {
  apiKey: "AIzaSyBXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX", // Você precisa substituir pela sua API key real
  authDomain: "painel-sancoes-roraima.firebaseapp.com",
  projectId: "painel-sancoes-roraima",
  storageBucket: "painel-sancoes-roraima.appspot.com",
  messagingSenderId: "123456789", // Substitua pelo seu Sender ID
  appId: "1:123456789:web:abcdef123456" // Substitua pelo seu App ID
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Exportar serviços
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
