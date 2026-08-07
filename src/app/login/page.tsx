"use client";

import React, { useState } from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { NeonButton } from "@/components/ui/NeonButton";
import { motion } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import { Heart } from "lucide-react";

export default function LoginPage() {
  const [loading, setLoading] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { loginAs } = useAuth();

  const handleAutoLogin = async (email: string, defaultName: string) => {
    setLoading(email);
    setError(null);

    try {
      await loginAs(email, defaultName);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Erro ao conectar.");
    } finally {
      setLoading(null);
    }
  };

  return (
    <main className="flex-1 flex flex-col items-center justify-center p-6 bg-[var(--color-love-bg)] min-h-screen relative overflow-hidden">
      {/* Glow background */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-[var(--color-love-neon)]/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-[var(--color-love-magic)]/15 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-2xl text-center mb-8 relative z-10">
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ repeat: Infinity, duration: 3 }}
          className="w-16 h-16 bg-[var(--color-love-neon)]/10 rounded-full flex items-center justify-center border border-[var(--color-love-neon)]/30 mx-auto mb-4 shadow-[0_0_15px_rgba(244,63,94,0.3)]"
        >
          <Heart className="text-[var(--color-love-neon)] fill-[var(--color-love-neon)]" size={32} />
        </motion.div>
        <h1 className="text-4xl font-extrabold tracking-tight text-white">LoveQuest</h1>
        <p className="text-gray-400 mt-2">Escolha quem está jogando agora para acessar o painel</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-2xl relative z-10">
        {/* Livia */}
        <GlassCard className="flex flex-col items-center justify-between p-8 text-center" glowColor="pink">
          <div className="w-20 h-20 rounded-full bg-[var(--color-love-neon)]/20 border border-[var(--color-love-neon)] flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(244,63,94,0.4)]">
            <span className="text-4xl">❤️</span>
          </div>
          <h2 className="text-2xl font-bold mb-2">Livia</h2>
          <p className="text-sm text-gray-400 mb-6">Responsável por enviar desafios e validar posições.</p>
          
          <NeonButton 
            onClick={() => handleAutoLogin("livia@lovequest.com", "Livia")}
            disabled={loading !== null}
            className="w-full animate-pulse"
          >
            {loading === "livia@lovequest.com" ? "Carregando..." : "Entrar como Livia"}
          </NeonButton>
        </GlassCard>

        {/* Gustavo */}
        <GlassCard className="flex flex-col items-center justify-between p-8 text-center" glowColor="purple">
          <div className="w-20 h-20 rounded-full bg-[var(--color-love-magic)]/20 border border-[var(--color-love-magic)] flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(139,92,246,0.4)]">
            <span className="text-4xl">💜</span>
          </div>
          <h2 className="text-2xl font-bold mb-2">Gustavo</h2>
          <p className="text-sm text-gray-400 mb-6">Responsável por enviar desafios e validar posições.</p>

          <NeonButton 
            onClick={() => handleAutoLogin("gustavo@lovequest.com", "Gustavo")}
            disabled={loading !== null}
            variant="accent"
            className="w-full"
          >
            {loading === "gustavo@lovequest.com" ? "Carregando..." : "Entrar como Gustavo"}
          </NeonButton>
        </GlassCard>
      </div>

      {error && (
        <div className="w-full max-w-2xl mt-6 relative z-10 bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl text-center text-sm">
          {error}
        </div>
      )}
    </main>
  );
}
