// ================================================================
//  Cruz Azul Portal | firebase.js
//  Configuración y helpers de Firebase (Firestore + Auth anónima)
//
//  IMPORTANTE: Las claves reales se cargan desde variables de entorno
//  definidas en .env (NUNCA se suben a GitHub).
//  En producción Vercel inyecta las variables automáticamente.
// ================================================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  serverTimestamp,
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import {
  getAuth,
  signInAnonymously,
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

// ----------------------------------------------------------------
//  1. CONFIGURACIÓN DEL PROYECTO
//     Reemplaza los valores con los de tu proyecto en Firebase Console
//     o cárgalos desde las variables de entorno (ver .env.example).
// ----------------------------------------------------------------
const firebaseConfig = {
  apiKey:            window.__ENV__?.FIREBASE_API_KEY            ?? "TU_API_KEY",
  authDomain:        window.__ENV__?.FIREBASE_AUTH_DOMAIN        ?? "tu-proyecto.firebaseapp.com",
  projectId:         window.__ENV__?.FIREBASE_PROJECT_ID         ?? "tu-proyecto-id",
  storageBucket:     window.__ENV__?.FIREBASE_STORAGE_BUCKET     ?? "tu-proyecto.appspot.com",
  messagingSenderId: window.__ENV__?.FIREBASE_MESSAGING_SENDER_ID ?? "000000000000",
  appId:             window.__ENV__?.FIREBASE_APP_ID             ?? "1:000000000000:web:abc123",
};

// ----------------------------------------------------------------
//  2. INICIALIZACIÓN
// ----------------------------------------------------------------
const app  = initializeApp(firebaseConfig);
const db   = getFirestore(app);
const auth = getAuth(app);

// Autenticación anónima automática al cargar el módulo
signInAnonymously(auth).catch((err) =>
  console.warn("[Firebase] Auth anónima falló:", err.code)
);

// ----------------------------------------------------------------
//  3. HELPERS PÚBLICOS
// ----------------------------------------------------------------

/**
 * Guarda un puntaje de trivia en Firestore.
 * @param {string} nickname  Nombre del jugador (máx. 20 caracteres)
 * @param {number} score     Aciertos sobre 20
 */
export async function saveScore(nickname, score) {
  try {
    await addDoc(collection(db, "leaderboard"), {
      nickname: nickname.slice(0, 20),
      score,
      pct: Math.round((score / 20) * 100),
      createdAt: serverTimestamp(),
    });
    console.info("[Firebase] Puntaje guardado:", { nickname, score });
    return true;
  } catch (err) {
    console.error("[Firebase] Error al guardar puntaje:", err);
    return false;
  }
}

/**
 * Obtiene el top-10 de puntajes desde Firestore.
 * @returns {Promise<Array>} Lista de documentos ordenada por score desc.
 */
export async function getLeaderboard() {
  try {
    const snap = await getDocs(collection(db, "leaderboard"));
    const rows = [];
    snap.forEach((doc) => rows.push({ id: doc.id, ...doc.data() }));
    return rows.sort((a, b) => b.score - a.score).slice(0, 10);
  } catch (err) {
    console.error("[Firebase] Error al leer leaderboard:", err);
    return [];
  }
}

/**
 * Registra un comentario/reporte de aficionado.
 * @param {string} mensaje  Texto del comentario (máx. 300 caracteres)
 */
export async function enviarComentario(mensaje) {
  try {
    await addDoc(collection(db, "comentarios"), {
      mensaje: mensaje.slice(0, 300),
      uid: auth.currentUser?.uid ?? "anon",
      createdAt: serverTimestamp(),
    });
    return true;
  } catch (err) {
    console.error("[Firebase] Error al enviar comentario:", err);
    return false;
  }
}

export { db, auth };
