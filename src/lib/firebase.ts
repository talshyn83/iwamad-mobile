import { initializeAuth } from 'firebase/auth';
import { persistence } from './authPersistence';
import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: 'AIzaSyDX8pC5cp-QEWEMSEt32Zjkq3pwGLxKCrY',
  authDomain: 'iwamad-chat-8e85b.firebaseapp.com',
  databaseURL: 'https://iwamad-chat-8e85b-default-rtdb.europe-west1.firebasedatabase.app',
  projectId: 'iwamad-chat-8e85b',
  storageBucket: 'iwamad-chat-8e85b.firebasestorage.app',
  messagingSenderId: '335204174785',
  appId: '1:335204174785:web:8cac096cf51c91fb02bd40',
};

export const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export const auth = initializeAuth(app, { persistence });