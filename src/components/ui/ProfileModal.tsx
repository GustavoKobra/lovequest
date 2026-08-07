"use client";

import { useState } from "react";
import { GlassCard } from "./GlassCard";
import { NeonButton } from "./NeonButton";
import { ProgressBar } from "./ProgressBar";
import { ACHIEVEMENTS_LIST, Achievement } from "@/lib/achievementsData";
import { 
  X, 
  Heart, 
  Coins, 
  Flame, 
  Trophy, 
  Lock, 
  CheckCircle2, 
  Sparkles, 
  Crown, 
  Zap, 
  LogOut,
  Award,
  User as UserIcon,
  ShieldCheck,
  Shield,
  Gift,
  MessageCircle,
  Bell,
  BookOpen,
  Swords,
  Dices,
  CalendarHeart
} from "lucide-react";

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: any;
  couple: any;
  onLogout?: () => void;
}

export function ProfileModal({ isOpen, onClose, user, couple, onLogout }: ProfileModalProps) {
  const [filter, setFilter] = useState<"all" | "unlocked" | "locked">("all");

  if (!isOpen || !user || !couple) return null;

  const maxXp = couple.level * 500;
  const progressPercent = Math.min((couple.jointXp / maxXp) * 100, 100);

  // Mapeia ícones pelo nome
  const getIcon = (iconName: string, size = 20) => {
    switch (iconName) {
      case "Flame": return <Flame size={size} />;
      case "Sparkles": return <Sparkles size={size} />;
      case "Coins": return <Coins size={size} />;
      case "Zap": return <Zap size={size} />;
      case "Crown": return <Crown size={size} />;
      case "Trophy": return <Trophy size={size} />;
      case "Shield": return <Shield size={size} />;
      case "ShieldCheck": return <ShieldCheck size={size} />;
      case "Gift": return <Gift size={size} />;
      case "MessageCircle": return <MessageCircle size={size} />;
      case "Bell": return <Bell size={size} />;
      case "BookOpen": return <BookOpen size={size} />;
      case "Swords": return <Swords size={size} />;
      case "Dices": return <Dices size={size} />;
      case "CalendarHeart": return <CalendarHeart size={size} />;
      case "Award": return <Award size={size} />;
      default: return <Heart size={size} />;
    }
  };

  // Processa as conquistas ativas
  const processedAchievements = ACHIEVEMENTS_LIST.map((ach) => ({
    ...ach,
    isUnlocked: ach.checkUnlocked(couple, user),
  }));

  const unlockedCount = processedAchievements.filter((a) => a.isUnlocked).length;
  const totalCount = processedAchievements.length;
  const overallProgress = Math.round((unlockedCount / totalCount) * 100);

  const filteredAchievements = processedAchievements.filter((ach) => {
    if (filter === "unlocked") return ach.isUnlocked;
    if (filter === "locked") return !ach.isUnlocked;
    return true;
  });

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="w-full max-w-2xl my-auto">
        <GlassCard className="w-full p-6 relative flex flex-col gap-6 shadow-[0_0_50px_rgba(244,63,94,0.25)] border border-white/10" glowColor="pink">
          
          {/* Botão de Fechar */}
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors cursor-pointer p-1 rounded-full bg-white/5 hover:bg-white/10"
          >
            <X size={20} />
          </button>

          {/* CABEÇALHO DO PERFIL */}
          <div className="flex flex-col sm:flex-row items-center gap-5 border-b border-white/10 pb-6">
            <div className="relative">
              <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-[var(--color-love-neon)] via-purple-500 to-amber-400 p-1 shadow-[0_0_20px_rgba(244,63,94,0.5)] animate-pulse">
                <div className="w-full h-full bg-[#120816] rounded-full flex items-center justify-center border-2 border-white/10">
                  <UserIcon size={36} className="text-[var(--color-love-neon)]" />
                </div>
              </div>
              <span className="absolute -bottom-1 -right-1 bg-amber-500 text-black text-[10px] font-black px-2 py-0.5 rounded-full border border-black shadow">
                LVL {couple.level}
              </span>
            </div>

            <div className="text-center sm:text-left flex-1">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                <h2 className="text-2xl font-extrabold text-white">{user.name}</h2>
                <span className="text-xs px-3 py-0.5 rounded-full bg-purple-500/20 text-purple-300 font-bold border border-purple-500/30 w-fit mx-auto sm:mx-0">
                  Perfil do Casal
                </span>
              </div>
              <p className="text-xs text-gray-400 mt-1">{user.email}</p>
              
              <div className="flex items-center justify-center sm:justify-start gap-2 mt-2 text-xs text-pink-400 font-medium">
                <ShieldCheck size={14} />
                <span>Casal Conectado • Nível {couple.level}</span>
              </div>
            </div>

            {onLogout && (
              <button 
                onClick={onLogout}
                className="flex items-center gap-2 text-xs text-red-400 hover:text-red-300 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 px-3 py-2 rounded-xl transition-all cursor-pointer mt-2 sm:mt-0"
              >
                <LogOut size={14} />
                <span>Sair da Conta</span>
              </button>
            )}
          </div>

          {/* VISÃO TOTAL DE STATS & PONTOS */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {/* XP DO CASAL */}
            <div className="bg-white/5 p-3 rounded-2xl border border-white/5 flex flex-col justify-between">
              <span className="text-[10px] uppercase font-bold text-gray-400">XP do Casal</span>
              <div className="flex items-center gap-1.5 mt-1">
                <Zap size={18} className="text-[var(--color-love-xp)]" />
                <span className="text-lg font-extrabold text-white">{couple.jointXp}</span>
              </div>
              <span className="text-[10px] text-gray-500 mt-1">Nível {couple.level}</span>
            </div>

            {/* LOVECOINS */}
            <div className="bg-white/5 p-3 rounded-2xl border border-white/5 flex flex-col justify-between">
              <span className="text-[10px] uppercase font-bold text-gray-400">Meus LoveCoins</span>
              <div className="flex items-center gap-1.5 mt-1">
                <Coins size={18} className="text-[var(--color-love-coin)]" />
                <span className="text-lg font-extrabold text-white">{user.loveCoins}</span>
              </div>
              <span className="text-[10px] text-gray-500 mt-1">Saldo Pessoal</span>
            </div>

            {/* OFENSIVA */}
            <div className="bg-white/5 p-3 rounded-2xl border border-white/5 flex flex-col justify-between">
              <span className="text-[10px] uppercase font-bold text-gray-400">Ofensiva</span>
              <div className="flex items-center gap-1.5 mt-1">
                <Flame size={18} className="text-orange-500 fill-orange-500/20" />
                <span className="text-lg font-extrabold text-white">{couple.streakDays} dias</span>
              </div>
              <span className="text-[10px] text-orange-400 font-semibold mt-1">Chama Ativa 🔥</span>
            </div>

            {/* CONQUISTAS */}
            <div className="bg-white/5 p-3 rounded-2xl border border-white/5 flex flex-col justify-between">
              <span className="text-[10px] uppercase font-bold text-gray-400">Emblemas</span>
              <div className="flex items-center gap-1.5 mt-1">
                <Trophy size={18} className="text-yellow-400" />
                <span className="text-lg font-extrabold text-white">{unlockedCount} / {totalCount}</span>
              </div>
              <span className="text-[10px] text-yellow-400 font-semibold mt-1">{overallProgress}% Concluído</span>
            </div>
          </div>

          {/* BARRA DE PROGRESSO DE NÍVEL */}
          <div className="bg-black/30 p-4 rounded-2xl border border-white/5 flex flex-col gap-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-gray-300">Progresso do Nível {couple.level}</span>
              <span className="font-extrabold text-[var(--color-love-xp)]">{couple.jointXp} / {maxXp} XP</span>
            </div>
            <ProgressBar progress={progressPercent} height={10} color="gradient" />
          </div>

          {/* SEÇÃO DE EMBLEMAS & CONQUISTAS */}
          <div className="flex flex-col gap-4 mt-2">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold flex items-center gap-2">
                  <Award className="text-amber-400" size={20} />
                  Mural de Emblemas & Conquistas
                </h3>
                <p className="text-xs text-gray-400">Complete desafios para desbloquear insígnias exclusivas.</p>
              </div>

              {/* Filtro de Conquistas */}
              <div className="flex bg-white/5 p-1 rounded-xl border border-white/10 self-start sm:self-auto">
                <button
                  onClick={() => setFilter("all")}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    filter === "all" ? "bg-[var(--color-love-neon)] text-white shadow" : "text-gray-400 hover:text-white"
                  }`}
                >
                  Todas ({totalCount})
                </button>
                <button
                  onClick={() => setFilter("unlocked")}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    filter === "unlocked" ? "bg-[var(--color-love-neon)] text-white shadow" : "text-gray-400 hover:text-white"
                  }`}
                >
                  🔓 ({unlockedCount})
                </button>
                <button
                  onClick={() => setFilter("locked")}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    filter === "locked" ? "bg-[var(--color-love-neon)] text-white shadow" : "text-gray-400 hover:text-white"
                  }`}
                >
                  🔒 ({totalCount - unlockedCount})
                </button>
              </div>
            </div>

            {/* GRADE DE EMBLEMAS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-72 overflow-y-auto pr-1">
              {filteredAchievements.length === 0 ? (
                <p className="text-xs text-gray-500 italic text-center col-span-2 py-6">
                  Nenhuma conquista encontrada neste filtro.
                </p>
              ) : (
                filteredAchievements.map((ach) => {
                  const glow = ach.isUnlocked
                    ? ach.rarity === "LEGENDARY" ? "shadow-[0_0_15px_rgba(245,158,11,0.3)] border-amber-500/40"
                    : ach.rarity === "EPIC" ? "shadow-[0_0_15px_rgba(168,85,247,0.3)] border-purple-500/40"
                    : ach.rarity === "RARE" ? "shadow-[0_0_15px_rgba(168,85,247,0.3)] border-purple-500/40"
                    : "shadow-[0_0_15px_rgba(244,63,94,0.3)] border-pink-500/40"
                    : "border-white/5 opacity-50";

                  const badgeBg = ach.isUnlocked
                    ? ach.rarity === "LEGENDARY" ? "bg-amber-500/15 text-amber-300 border-amber-500/30"
                    : ach.rarity === "EPIC" ? "bg-purple-500/15 text-purple-300 border-purple-500/30"
                    : ach.rarity === "RARE" ? "bg-purple-500/15 text-purple-300 border-purple-500/30"
                    : "bg-pink-500/15 text-pink-300 border-pink-500/30"
                    : "bg-white/5 text-gray-500 border-white/5";

                  return (
                    <div
                      key={ach.id}
                      className={`p-3 rounded-2xl border flex items-start gap-3 relative transition-all duration-300 ${glow} bg-black/40`}
                    >
                      {/* Ícone do Emblema */}
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center border shrink-0 ${badgeBg}`}>
                        {ach.isUnlocked ? getIcon(ach.iconName, 24) : <Lock size={20} className="text-gray-500" />}
                      </div>

                      {/* Conteúdo da Conquista */}
                      <div className="flex-1 pr-4">
                        <div className="flex items-center gap-1.5">
                          <h4 className={`text-sm font-bold leading-tight ${ach.isUnlocked ? "text-white" : "text-gray-400"}`}>
                            {ach.title}
                          </h4>
                          {ach.isUnlocked && <CheckCircle2 size={14} className="text-green-400 shrink-0" />}
                        </div>

                        <p className="text-[11px] text-gray-400 mt-1 leading-snug">
                          {ach.description}
                        </p>

                        <div className="flex items-center gap-2 mt-2">
                          <span className={`text-[9px] uppercase font-black px-2 py-0.5 rounded ${badgeBg}`}>
                            {ach.rarity}
                          </span>
                          <span className="text-[10px] font-bold text-[var(--color-love-xp)]">
                            +{ach.xpBonus} XP
                          </span>
                          <span className="text-[10px] font-bold text-[var(--color-love-coin)]">
                            +{ach.coinBonus} C
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          <div className="mt-2">
            <NeonButton onClick={onClose} variant="secondary" className="w-full py-3 text-sm">
              Fechar Perfil
            </NeonButton>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
