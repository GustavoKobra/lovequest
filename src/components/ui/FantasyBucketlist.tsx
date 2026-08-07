"use client";

import { useState, useEffect } from "react";
import { GlassCard } from "./GlassCard";
import { NeonButton } from "./NeonButton";
import { FANTASIES_LIST, FantasyItem } from "@/lib/fantasiesData";
import { 
  Sparkles, 
  Flame, 
  Heart, 
  Lock, 
  CheckCircle2, 
  Smile, 
  Moon, 
  Music, 
  Zap, 
  Dices, 
  Crown, 
  Gift,
  HelpCircle
} from "lucide-react";

interface FantasyBucketlistProps {
  user: any;
  couple: any;
  onRefreshAuth?: () => Promise<void>;
}

interface VoteRecord {
  fantasyId: string;
  userId: string;
  vote: "YES" | "MAYBE" | "NO";
}

export function FantasyBucketlist({ user, couple, onRefreshAuth }: FantasyBucketlistProps) {
  const [votes, setVotes] = useState<VoteRecord[]>([]);
  const [completedMatches, setCompletedMatches] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<"all" | "matches" | "pending">("all");
  const [actionLoading, setActionLoading] = useState(false);

  // Carrega os votos do localStorage sincronizado com o casal no MVP
  useEffect(() => {
    if (!couple) return;
    const storageKey = `fantasy_votes_${couple.id}`;
    const completedKey = `fantasy_completed_${couple.id}`;
    
    const savedVotes = localStorage.getItem(storageKey);
    if (savedVotes) {
      try {
        setVotes(JSON.parse(savedVotes));
      } catch (err) {
        console.error(err);
      }
    }

    const savedCompleted = localStorage.getItem(completedKey);
    if (savedCompleted) {
      try {
        setCompletedMatches(JSON.parse(savedCompleted));
      } catch (err) {
        console.error(err);
      }
    }
  }, [couple]);

  const saveVote = (fantasyId: string, voteValue: "YES" | "MAYBE" | "NO") => {
    if (!user || !couple) return;

    const storageKey = `fantasy_votes_${couple.id}`;
    const newVotes = votes.filter(v => !(v.fantasyId === fantasyId && v.userId === user.id));
    newVotes.push({
      fantasyId,
      userId: user.id,
      vote: voteValue
    });

    setVotes(newVotes);
    localStorage.setItem(storageKey, JSON.stringify(newVotes));
  };

  // Mapeia ícones pelo nome
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Flame": return <Flame size={20} className="text-pink-500" />;
      case "Sparkles": return <Sparkles size={20} className="text-amber-400" />;
      case "Heart": return <Heart size={20} className="text-red-500 fill-red-500/20" />;
      case "Lock": return <Lock size={20} className="text-purple-400" />;
      case "Music": return <Music size={20} className="text-cyan-400" />;
      case "Zap": return <Zap size={20} className="text-yellow-400" />;
      case "Moon": return <Moon size={20} className="text-blue-400" />;
      case "Dices": return <Dices size={20} className="text-rose-400" />;
      case "Crown": return <Crown size={20} className="text-amber-400" />;
      case "Gift": return <Gift size={20} className="text-emerald-400" />;
      default: return <Smile size={20} className="text-pink-400" />;
    }
  };

  // Calcula se houve MATCH mútuo em uma fantasia
  const getMatchStatus = (fantasyId: string) => {
    const userVote = votes.find(v => v.fantasyId === fantasyId && v.userId === user.id)?.vote;
    
    // Procura voto do parceiro (qualquer userId diferente do atual)
    const partnerVote = votes.find(v => v.fantasyId === fantasyId && v.userId !== user.id)?.vote;

    // Se ambos votaram SIM ou TALVEZ -> MATCH MÚTUO!
    const userLikes = userVote === "YES" || userVote === "MAYBE";
    const partnerLikes = partnerVote === "YES" || partnerVote === "MAYBE";

    const isMatch = userLikes && partnerLikes;
    const isCompleted = completedMatches.includes(fantasyId);

    return {
      userVote,
      partnerVote,
      isMatch,
      isCompleted
    };
  };

  const handleCompleteMatch = (fantasyId: string) => {
    if (!couple) return;
    const completedKey = `fantasy_completed_${couple.id}`;
    if (!completedMatches.includes(fantasyId)) {
      const nextCompleted = [...completedMatches, fantasyId];
      setCompletedMatches(nextCompleted);
      localStorage.setItem(completedKey, JSON.stringify(nextCompleted));
      alert("Parabéns ao casal! Fantasia realizada com sucesso! 🎉💜");
    }
  };

  const allMatchesCount = FANTASIES_LIST.filter(f => getMatchStatus(f.id).isMatch).length;

  const [selectedCategory, setSelectedCategory] = useState<string>("TODAS");

  const filteredFantasies = FANTASIES_LIST.filter(f => {
    const status = getMatchStatus(f.id);
    if (activeTab === "matches" && !status.isMatch) return false;
    if (activeTab === "pending" && (!status.userVote || status.isMatch)) return false;
    if (selectedCategory !== "TODAS" && f.category !== selectedCategory) return false;
    return true;
  });

  return (
    <div className="flex flex-col gap-6 w-full max-w-5xl mx-auto">
      
      {/* CABEÇALHO DO BUCKETLIST */}
      <GlassCard className="p-6 flex flex-col gap-4 text-center relative overflow-hidden" glowColor="pink">
        <div className="flex items-center justify-center gap-2">
          <Sparkles className="text-amber-400" size={24} />
          <h2 className="text-2xl font-black text-white">Bucketlist de Fantasias Ocultas</h2>
        </div>
        <p className="text-xs text-gray-300 max-w-xl mx-auto leading-relaxed">
          Respondam em segredo às fantasias abaixo! Se <strong>ambos</strong> tiverem interesse ou curiosidade, o aplicativo revela o <strong>MATCH MÚTUO 🎉</strong>. Se apenas um quiser, sua resposta permanece <strong>100% oculta e protegida</strong>!
        </p>

        {/* CONTADOR DE MATCHES */}
        <div className="flex items-center justify-center gap-3 mt-1">
          <div className="bg-gradient-to-r from-pink-500/20 to-purple-500/20 border border-pink-500/40 text-pink-300 font-extrabold px-4 py-2 rounded-full text-xs flex items-center gap-2 shadow-[0_0_15px_rgba(244,63,94,0.3)]">
            <Flame size={16} className="fill-pink-400 text-pink-400" />
            <span>{allMatchesCount} Matches de Fantasias Encontrados!</span>
          </div>
        </div>

        {/* NAVEGAÇÃO DE TABS */}
        <div className="flex justify-center gap-2 mt-3 flex-wrap">
          <button
            onClick={() => setActiveTab("all")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === "all" ? "bg-[var(--color-love-neon)] text-white shadow" : "bg-white/5 text-gray-400 hover:text-white"
            }`}
          >
            Explorar Todas ({FANTASIES_LIST.length})
          </button>
          <button
            onClick={() => setActiveTab("matches")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === "matches" ? "bg-amber-500 text-black shadow" : "bg-white/5 text-gray-400 hover:text-white"
            }`}
          >
            🔥 Meus Matches ({allMatchesCount})
          </button>
          <button
            onClick={() => setActiveTab("pending")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === "pending" ? "bg-purple-600 text-white shadow" : "bg-white/5 text-gray-400 hover:text-white"
            }`}
          >
            🔒 Minhas Escolhas Secretas
          </button>
        </div>

        {/* NAVEGAÇÃO DE CATEGORIAS */}
        <div className="flex justify-center gap-1.5 flex-wrap pt-3 border-t border-white/5">
          {["TODAS", "Romance & Preliminares", "Sensações & Toques", "Brincadeiras & Jogos", "Fantasias Apimentadas", "Lugares & Ambientes"].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-lg text-[10px] font-extrabold uppercase transition-all cursor-pointer border ${
                selectedCategory === cat
                  ? "bg-gradient-to-r from-pink-500 to-purple-600 text-white border-pink-400 shadow-[0_0_10px_rgba(244,63,94,0.3)]"
                  : "bg-white/5 text-gray-400 border-white/5 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </GlassCard>

      {/* GRID DE FANTASIAS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-12">
        {filteredFantasies.length === 0 ? (
          <div className="col-span-2 text-center py-12 text-gray-400 text-xs italic">
            Nenhuma fantasia encontrada nesta aba. Continue explorando e votando em segredo!
          </div>
        ) : (
          filteredFantasies.map((item) => {
            const { userVote, isMatch, isCompleted } = getMatchStatus(item.id);

            return (
              <GlassCard 
                key={item.id} 
                className={`p-5 flex flex-col justify-between gap-4 relative transition-all duration-300 ${
                  isMatch ? 'border-amber-400/60 shadow-[0_0_25px_rgba(245,158,11,0.25)] bg-gradient-to-br from-amber-500/10 via-black/40 to-black/40' : ''
                }`}
                glowColor={isMatch ? "amber" : "none"}
              >
                {/* CABEÇALHO DO CARD */}
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                    {getIcon(item.icon)}
                  </div>
                  
                  <div className="flex-1 pr-4">
                    <div className="flex items-center gap-2">
                      <span className="text-[9px] uppercase font-bold text-gray-400 px-2 py-0.5 rounded bg-black/40 border border-white/5">
                        {item.category}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-white mt-1 leading-snug">{item.title}</h3>
                    <p className="text-xs text-gray-300 mt-1 leading-relaxed">{item.description}</p>
                  </div>
                </div>

                {/* STATUS DE REVELAÇÃO DO MATCH */}
                {isMatch ? (
                  <div className="bg-amber-500/15 border border-amber-500/30 p-3 rounded-xl flex flex-col gap-2 text-center">
                    <div className="flex items-center justify-center gap-2 text-amber-300 font-extrabold text-xs">
                      <Flame className="fill-amber-400 text-amber-400 animate-bounce" size={18} />
                      <span>MATCH PERFEITO DO CASAL! 🎉</span>
                    </div>
                    <p className="text-[11px] text-amber-200/80">Ambos demonstraram interesse em realizar esta fantasia juntos!</p>
                    
                    {isCompleted ? (
                      <div className="mt-1 bg-green-500/20 text-green-300 font-bold text-xs py-2 rounded-lg border border-green-500/30 flex items-center justify-center gap-1.5">
                        <CheckCircle2 size={16} />
                        <span>Fantasia Realizada! (+{item.xpReward} XP)</span>
                      </div>
                    ) : (
                      <button
                        onClick={() => handleCompleteMatch(item.id)}
                        className="mt-1 bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs py-2 px-4 rounded-lg transition-all shadow cursor-pointer"
                      >
                        Marcar como Realizada ✔️ (+{item.xpReward} XP)
                      </button>
                    )}
                  </div>
                ) : userVote ? (
                  <div className="bg-purple-500/10 border border-purple-500/20 p-2.5 rounded-xl flex items-center justify-between text-xs">
                    <span className="text-purple-300 font-medium flex items-center gap-1.5">
                      <Lock size={14} className="text-purple-400" />
                      Voto Secreto Registrado ({userVote === "YES" ? "❤️ Quero Muito" : userVote === "MAYBE" ? "🤔 Curiosidade" : "🚫 Passo"})
                    </span>
                    <span className="text-[10px] text-gray-400 italic">Aguardando parceiro</span>
                  </div>
                ) : null}

                {/* BOTÕES DE VOTAÇÃO SECRETA */}
                <div className="flex flex-col gap-1.5 pt-2 border-t border-white/5">
                  <span className="text-[10px] font-bold text-gray-400 uppercase">Seu Voto Secreto:</span>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      onClick={() => saveVote(item.id, "YES")}
                      className={`py-2 px-1 rounded-xl text-[11px] font-extrabold transition-all cursor-pointer flex flex-col items-center gap-0.5 border ${
                        userVote === "YES" 
                          ? "bg-pink-500 text-white border-pink-400 shadow-[0_0_10px_rgba(244,63,94,0.4)]" 
                          : "bg-white/5 text-gray-300 border-white/10 hover:bg-white/10"
                      }`}
                    >
                      <span>❤️</span>
                      <span>Quero Muito!</span>
                    </button>

                    <button
                      onClick={() => saveVote(item.id, "MAYBE")}
                      className={`py-2 px-1 rounded-xl text-[11px] font-extrabold transition-all cursor-pointer flex flex-col items-center gap-0.5 border ${
                        userVote === "MAYBE" 
                          ? "bg-purple-600 text-white border-purple-400 shadow-[0_0_10px_rgba(168,85,247,0.4)]" 
                          : "bg-white/5 text-gray-300 border-white/10 hover:bg-white/10"
                      }`}
                    >
                      <span>🤔</span>
                      <span>Curiosidade</span>
                    </button>

                    <button
                      onClick={() => saveVote(item.id, "NO")}
                      className={`py-2 px-1 rounded-xl text-[11px] font-extrabold transition-all cursor-pointer flex flex-col items-center gap-0.5 border ${
                        userVote === "NO" 
                          ? "bg-gray-700 text-gray-200 border-gray-500" 
                          : "bg-white/5 text-gray-400 border-white/10 hover:bg-white/10"
                      }`}
                    >
                      <span>🚫</span>
                      <span>Passo</span>
                    </button>
                  </div>
                </div>

              </GlassCard>
            );
          })
        )}
      </div>
    </div>
  );
}
