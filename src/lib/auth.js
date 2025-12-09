"use client";

import { auth } from "./firebase";
import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";

// Login básico (igual o antigo)
export function login(email, password) {
  return signInWithEmailAndPassword(auth, email, password);
}

// Logout
export function logout() {
  return signOut(auth);
}

// Listener de autenticação
export function listenAuth(callback) {
  return onAuthStateChanged(auth, callback);
}

// Login com retorno simplificado (para usar no formulário)
export async function loginUser(email, password) {
  try {
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );

    return {
      ok: true,
      user: userCredential.user,
    };
  } catch (error) {
    return {
      ok: false,
      error: error.message,
    };
  }
}
