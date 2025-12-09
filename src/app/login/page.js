"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { login } from "@/lib/auth";
import { auth, app } from "@/lib/firebase";
import { getFunctions, httpsCallable } from "firebase/functions";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      // 1. Login via Firebase Auth
      await login(email, password);

      // 2. Aguarda claims carregarem
      const token = await auth.currentUser.getIdTokenResult();

      // 3. Chama a Cloud Function para registrar no Firestore
      try {
        const functions = getFunctions(app);
        const syncUser = httpsCallable(functions, "createOrUpdateUser");
        await syncUser();
      } catch (err) {
        console.error("Erro na Cloud Function:", err);
      }

      // 4. Redirecionamento baseado nas permissões
      if (token.claims.admin) {
        router.push("/dashboard");
        return;
      }

      if (token.claims.streamer) {
        router.push("/dashboard");
        return;
      }

      setError("Você não possui permissão para acessar o dashboard.");
      await auth.signOut();
    } catch (err) {
      console.error(err);
      setError("Credenciais inválidas.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 text-white">
      <form
        onSubmit={handleLogin}
        className="bg-gray-900 p-6 rounded-xl w-full max-w-sm space-y-4 border border-gray-700"
      >
        <h1 className="text-xl font-bold text-center">Login</h1>

        {error && <p className="text-red-400 text-center text-sm">{error}</p>}

        <input
          className="w-full p-2 rounded bg-gray-800 border border-gray-700"
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="w-full p-2 rounded bg-gray-800 border border-gray-700"
          type="password"
          placeholder="Senha"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 transition p-2 rounded font-semibold"
        >
          Entrar
        </button>
      </form>
    </div>
  );
}
