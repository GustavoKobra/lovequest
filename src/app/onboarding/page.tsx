"use client";

import React, { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { createCouple, joinCouple } from "@/app/actions/authActions";
import { GlassCard } from "@/components/ui/GlassCard";
import { NeonButton } from "@/components/ui/NeonButton";
import { Heart, Plus, Users, Copy, Check } from "lucide-react";
import { motion } from "framer-motion";

export default function OnboardingPage() {
  const { user, refreshAuth } = useAuth();
  const [inviteCode, setInviteCode] = useState("");
  const [createdCode, setCreatedCode] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleCreate = async () => {
    if (!user) return;
    setLoading(true);
    setError(null);

    const res = await createCouple(user.id);
    if (res.success && res.coupleId) {
      setCreatedCode(res.coupleId);
      await refreshAuth();
    } else {
      setError(res.error || "Erro ao criar o casal.");
    }
    setLoading(false);
  };

  const handleJoin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !inviteCode.trim()) return;
    setLoading(true);
    setError(null);

    const res = await joinCouple(user.id, inviteCode.trim());
    if (res.success) {
      await refreshAuth();
    } else {
      setError(res.error || "Erro ao entrar no casal.");
    }
    setLoading(false);
  };

  const copyToClipboard = () => {
    if (!createdCode) return;
    navigator.clipboard.writeText(createdCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="flex-1 flex items-center justify-center p-6 bg-[var(--color-love-bg)] min-h-screen relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[var(--color-love-neon)]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="w-full max-w-2xl flex flex-col gap-6 relative z-10">
        <header className="text-center mb-4">
          <h1 className="text-3xl font-extrabold text-white flex items-center justify-center gap-2">
            <Heart size={28} className="text-[var(--color-love-neon)] fill-[var(--color-love-neon)]" />
            Conecte seu Relacionamento
          </h1>
          <p className="text-gray-400 mt-2">
            Para começar a jogar, você precisa criar um grupo de casal ou entrar em um existente.
          </p>
        </header>

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl text-center text-sm">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Criar Casal */}
          <GlassCard className="flex flex-col h-full justify-between p-8" glowColor="pink">
            <div>
              <div className="w-12 h-12 rounded-xl bg-[var(--color-love-neon)]/10 border border-[var(--color-love-neon)]/20 flex items-center justify-center mb-6">
                <Plus className="text-[var(--color-love-neon)]" size={24} />
              </div>
              <h2 className="text-xl font-bold mb-2">Criar um Casal</h2>
              <p className="text-sm text-gray-400 mb-6">
                Gere um código de convite único e envie para o seu parceiro se conectar.
              </p>
            </div>

            {createdCode ? (
              <div className="flex flex-col gap-3">
                <div className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 flex items-center justify-between">
                  <span className="text-xs font-mono select-all truncate text-gray-300">{createdCode}</span>
                  <button onClick={copyToClipboard} className="text-gray-400 hover:text-white transition-colors ml-2">
                    {copied ? <Check size={18} className="text-green-400" /> : <Copy size={18} />}
                  </button>
                </div>
                <p className="text-[10px] text-[var(--color-love-neon)] font-bold text-center animate-pulse">
                  Aguardando parceiro entrar...
                </p>
              </div>
            ) : (
              <NeonButton onClick={handleCreate} disabled={loading} className="w-full">
                {loading ? "Criando..." : "Gerar Código"}
              </NeonButton>
            )}
          </GlassCard>

          {/* Entrar em Casal */}
          <GlassCard className="flex flex-col h-full justify-between p-8" glowColor="purple">
            <div>
              <div className="w-12 h-12 rounded-xl bg-[var(--color-love-magic)]/10 border border-[var(--color-love-magic)]/20 flex items-center justify-center mb-6">
                <Users className="text-[var(--color-love-magic)]" size={24} />
              </div>
              <h2 className="text-xl font-bold mb-2">Entrar em Casal</h2>
              <p className="text-sm text-gray-400 mb-6">
                Insira o código enviado pelo seu parceiro para vincular suas contas.
              </p>
            </div>

            <form onSubmit={handleJoin} className="flex flex-col gap-4">
              <input
                type="text"
                required
                placeholder="Cole o código do parceiro"
                value={inviteCode}
                onChange={(e) => setInviteCode(e.target.value)}
                disabled={!!createdCode || loading}
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[var(--color-love-magic)] focus:ring-1 focus:ring-[var(--color-love-magic)] transition-all text-sm"
              />
              <NeonButton type="submit" variant="accent" disabled={!!createdCode || loading} className="w-full">
                {loading ? "Conectando..." : "Conectar"}
              </NeonButton>
            </form>
          </GlassCard>
        </div>
      </div>
    </main>
  );
}
