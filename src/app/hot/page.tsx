"use client";

import { useAuth } from "@/context/AuthContext";
import { GlassCard } from "@/components/ui/GlassCard";
import { NeonButton } from "@/components/ui/NeonButton";
import { FantasyBucketlist } from "@/components/ui/FantasyBucketlist";
import { unlockPositionAction } from "@/app/actions/questActions";
import { Lock, Heart, Flame, X, Sparkles, CheckCircle2 } from "lucide-react";
import { useState, useEffect } from "react";
import { KAMASUTRA_POSITIONS, KamasutraPosition } from "@/lib/kamasutraData";

export default function HotPage() {
  const { user, couple, refreshAuth, loading: authLoading } = useAuth();
  const [positions, setPositions] = useState<KamasutraPosition[]>(KAMASUTRA_POSITIONS);
  const [loading, setLoading] = useState(false);
  const [selectedPos, setSelectedPos] = useState<KamasutraPosition | null>(null);

  // Controle das seções da aba Hot
  const [hotSection, setHotSection] = useState<"kamasutra" | "fantasies">("kamasutra");

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'><rect width='100%' height='100%' fill='%23180b24'/><circle cx='200' cy='150' r='80' fill='none' stroke='%23f43f5e' stroke-width='4' opacity='0.3'/><path d='M200 110 C210 90, 240 90, 250 115 C260 140, 200 170, 200 190 C200 170, 140 140, 150 115 C160 90, 190 90, 200 110 Z' fill='%23f43f5e' opacity='0.8'/><text x='50%' y='85%' text-anchor='middle' fill='%23ec4899' font-size='16' font-family='sans-serif' font-weight='bold'>LOVEQUEST HOT</text></svg>";
  };

  // Carrega status de desbloqueio do localStorage para manter persistência no navegador no MVP
  useEffect(() => {
    const saved = localStorage.getItem("unlocked_positions");
    if (saved) {
      const unlockedIds = JSON.parse(saved) as number[];
      setPositions(prev =>
        prev.map(p => ({
          ...p,
          unlocked: unlockedIds.includes(p.id) || p.id <= 2
        }))
      );
    }
  }, []);

  const handleUnlock = async (posId: number, xp: number, coins: number) => {
    if (!couple || loading) return;
    setLoading(true);

    const res = await unlockPositionAction(couple.id, xp, coins);
    if (res.success) {
      const saved = localStorage.getItem("unlocked_positions");
      const unlockedIds = saved ? (JSON.parse(saved) as number[]) : [1, 2];
      if (!unlockedIds.includes(posId)) {
        unlockedIds.push(posId);
      }
      localStorage.setItem("unlocked_positions", JSON.stringify(unlockedIds));

      setPositions(prev =>
        prev.map(p => (p.id === posId ? { ...p, unlocked: true } : p))
      );

      await refreshAuth();
      setSelectedPos(null);
      alert("Posição concluída com sucesso! XP e Moedas adicionados ao casal!");
    } else {
      alert("Erro ao desbloquear: " + res.error);
    }
    setLoading(false);
  };

  const unlockedCount = positions.filter(p => p.unlocked).length;
  const totalCount = positions.length;

  if (authLoading) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-screen bg-[var(--color-love-bg)]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[var(--color-love-neon)]" />
      </div>
    );
  }

  if (!couple) return null;

  return (
    <main className="flex-1 p-6 max-w-5xl mx-auto w-full flex flex-col gap-8 pb-24">
      
      {/* CABEÇALHO DA ABA HOT */}
      <header className="mt-4 text-center">
        <h1 className="text-3xl font-bold mb-2 flex items-center justify-center gap-2">
          <Flame className="text-[var(--color-love-neon)] fill-[var(--color-love-neon)]" />
          Álbum & Fantasias Hot
        </h1>
        <p className="text-gray-400">Desbloqueie posições românticas e descubra desejos secretos em conjunto.</p>
        
        <div className="flex flex-wrap gap-3 justify-center mt-4">
          <div className="bg-[var(--color-love-neon)]/10 text-[var(--color-love-neon)] px-4 py-2 rounded-full font-bold border border-[var(--color-love-neon)]/20 shadow-[0_0_10px_rgba(244,63,94,0.2)]">
            Progresso Kamasutra: {unlockedCount} / {totalCount}
          </div>
          <div className="bg-orange-500/10 text-orange-500 px-4 py-2 rounded-full font-bold border border-orange-500/20 shadow-[0_0_10px_rgba(249,115,22,0.2)] flex items-center gap-1.5">
            <Flame size={16} className="fill-orange-500 text-orange-500" />
            <span>Ofensiva: {couple.streakDays} dias</span>
          </div>
        </div>
      </header>

      {/* NAVEGAÇÃO ENTRE ÁLBUM KAMASUTRA E BUCKETLIST DE FANTASIAS */}
      <div className="flex justify-center gap-2 bg-white/5 p-1.5 rounded-2xl border border-white/10 max-w-md mx-auto w-full shadow-lg">
        <button
          onClick={() => setHotSection("kamasutra")}
          className={`flex-1 py-3 px-4 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center justify-center gap-2 ${
            hotSection === "kamasutra"
              ? "bg-[var(--color-love-neon)] text-white shadow-[0_0_15px_rgba(244,63,94,0.4)]"
              : "text-gray-400 hover:text-white"
          }`}
        >
          <Flame size={16} />
          <span>Álbum Kamasutra (64)</span>
        </button>

        <button
          onClick={() => setHotSection("fantasies")}
          className={`flex-1 py-3 px-4 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center justify-center gap-2 ${
            hotSection === "fantasies"
              ? "bg-[var(--color-love-magic)] text-white shadow-[0_0_15px_rgba(168,85,247,0.4)]"
              : "text-gray-400 hover:text-white"
          }`}
        >
          <Sparkles size={16} />
          <span>Fantasias Ocultas 🔮</span>
        </button>
      </div>

      {/* SEÇÃO 1: ÁLBUM KAMASUTRA */}
      {hotSection === "kamasutra" && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 pb-8">
          {positions.map((pos) => (
            <GlassCard 
              key={pos.id} 
              onClick={() => setSelectedPos(pos)}
              className={`flex flex-col items-center p-3 text-center transition-all cursor-pointer relative overflow-hidden group ${
                !pos.unlocked ? 'opacity-75 hover:opacity-100' : 'hover:scale-[1.03] shadow-[0_0_20px_rgba(244,63,94,0.15)]'
              }`}
              glowColor={pos.unlocked && pos.rarity === "EPIC" ? "purple" : (pos.unlocked && pos.rarity === "RARE" ? "purple" : (pos.unlocked ? "pink" : "none"))}
            >
              {/* Tag de Categoria */}
              <span className="absolute top-2 left-2 text-[9px] font-bold px-2 py-0.5 rounded-full bg-black/80 backdrop-blur-md text-pink-300 border border-white/10 z-10 shadow">
                {pos.category}
              </span>

              {/* Imagem Ilustrativa da Posição */}
              <div className="w-full h-32 rounded-xl overflow-hidden mb-2 relative bg-black/40 border border-white/10">
                <img 
                  src={pos.image} 
                  alt={pos.name}
                  onError={handleImageError}
                  className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 ${!pos.unlocked ? 'grayscale contrast-125' : ''}`}
                />
                {!pos.unlocked && (
                  <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] flex items-center justify-center">
                    <div className="p-2 rounded-full bg-black/80 border border-white/20 text-gray-400 shadow">
                      <Lock size={18} />
                    </div>
                  </div>
                )}
              </div>

              <h3 className="text-sm font-bold leading-tight mb-2 line-clamp-1">{pos.name}</h3>

              <div className="flex items-center justify-between w-full mt-auto pt-2 border-t border-white/5">
                <span className={`text-[9px] uppercase font-black px-1.5 py-0.5 rounded ${
                  pos.rarity === "EPIC" ? "bg-amber-500/20 text-amber-300 border border-amber-500/30" : 
                  pos.rarity === "RARE" ? "bg-purple-500/20 text-purple-300 border border-purple-500/30" : 
                  "bg-pink-500/20 text-pink-300 border border-pink-500/30"
                }`}>
                  {pos.rarity}
                </span>
                <div className="flex items-center gap-1.5 text-[10px] font-bold">
                  <span className="text-[var(--color-love-xp)]">+{pos.xp} XP</span>
                  <span className="text-[var(--color-love-coin)]">+{pos.coins} C</span>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      )}

      {/* SEÇÃO 2: BUCKETLIST DE FANTASIAS OCULTAS */}
      {hotSection === "fantasies" && (
        <FantasyBucketlist 
          user={user} 
          couple={couple} 
          onRefreshAuth={refreshAuth} 
        />
      )}

      {/* Modal de Detalhes e Instruções da Posição */}
      {selectedPos && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 backdrop-blur-md animate-fade-in overflow-y-auto">
          <div className="w-full max-w-lg my-auto">
            <GlassCard className="w-full p-6 flex flex-col gap-5 relative border border-white/10 shadow-[0_0_50px_rgba(244,63,94,0.3)]" glowColor="pink">
              
              {/* Botão de Fechar */}
              <button 
                onClick={() => setSelectedPos(null)}
                className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors cursor-pointer p-1.5 rounded-full bg-black/50 hover:bg-black/80 border border-white/10 z-20"
              >
                <X size={20} />
              </button>

              {/* Imagem em Destaque */}
              <div className="w-full h-56 rounded-2xl overflow-hidden relative border border-white/10 bg-black/50 shadow-2xl">
                <img 
                  src={selectedPos.image} 
                  alt={selectedPos.name}
                  onError={handleImageError}
                  className={`w-full h-full object-cover ${!selectedPos.unlocked ? 'grayscale contrast-125' : ''}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex items-end p-4">
                  <div>
                    <span className="text-[10px] uppercase font-extrabold px-2 py-0.5 rounded-full bg-[var(--color-love-neon)] text-white shadow">
                      {selectedPos.category}
                    </span>
                    <h2 className="text-2xl font-black text-white mt-1">{selectedPos.name}</h2>
                  </div>
                </div>
              </div>

              {/* Descrição Curta */}
              <p className="text-xs text-gray-300 leading-relaxed italic bg-white/5 p-3 rounded-xl border border-white/5">
                "{selectedPos.description}"
              </p>

              {/* Seção: Como Fazer (Passo a Passo) */}
              <div className="flex flex-col gap-2">
                <h3 className="text-sm font-bold text-pink-400 flex items-center gap-1.5">
                  <Sparkles size={16} />
                  Como Fazer (Passo a Passo):
                </h3>
                <div className="flex flex-col gap-2 bg-black/40 p-4 rounded-xl border border-white/5 text-xs text-gray-200">
                  {selectedPos.steps ? (
                    selectedPos.steps.map((step: string, index: number) => (
                      <div key={index} className="flex items-start gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-pink-500/20 text-pink-300 font-bold flex items-center justify-center text-[10px] shrink-0 border border-pink-500/30">
                          {index + 1}
                        </span>
                        <p className="leading-snug pt-0.5">{step}</p>
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-400">Siga as orientações românticas para realizar esta posição confortavelmente.</p>
                  )}
                </div>
              </div>

              {/* Dica de Ouro */}
              {selectedPos.tips && (
                <div className="bg-amber-500/10 border border-amber-500/20 p-3 rounded-xl flex items-start gap-2.5 text-xs text-amber-300">
                  <Flame size={18} className="shrink-0 text-amber-400 mt-0.5" />
                  <div>
                    <strong className="block text-[11px] uppercase font-bold text-amber-400">Dica de Ouro:</strong>
                    <p className="leading-snug mt-0.5">{selectedPos.tips}</p>
                  </div>
                </div>
              )}

              {/* Recompensas & Ações */}
              <div className="flex justify-around bg-white/5 p-3 rounded-xl border border-white/5">
                <div className="text-center">
                  <p className="text-[10px] text-gray-400 uppercase font-bold">XP ao Concluir</p>
                  <p className="text-base font-extrabold text-[var(--color-love-xp)]">+{selectedPos.xp} XP</p>
                </div>
                <div className="text-center">
                  <p className="text-[10px] text-gray-400 uppercase font-bold">Moedas Ganhas</p>
                  <p className="text-base font-extrabold text-[var(--color-love-coin)]">+{selectedPos.coins} Coins</p>
                </div>
              </div>

              <div className="flex gap-3 mt-1">
                {!selectedPos.unlocked ? (
                  <NeonButton 
                    onClick={() => handleUnlock(selectedPos.id, selectedPos.xp, selectedPos.coins)}
                    disabled={loading}
                    className="flex-1 py-3 text-sm"
                  >
                    {loading ? "Desbloqueando..." : "Marcar como Concluída ✔️"}
                  </NeonButton>
                ) : (
                  <div className="flex-1 bg-green-500/10 border border-green-500/30 text-green-400 py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2">
                    <CheckCircle2 size={16} />
                    <span>Posição Concluída pelo Casal!</span>
                  </div>
                )}
                <NeonButton 
                  onClick={() => setSelectedPos(null)}
                  variant="secondary"
                  className="px-5 py-3 text-sm"
                >
                  Fechar
                </NeonButton>
              </div>
            </GlassCard>
          </div>
        </div>
      )}
    </main>
  );
}
