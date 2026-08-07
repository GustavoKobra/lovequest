"use client";

import { useAuth } from "@/context/AuthContext";
import { GlassCard } from "@/components/ui/GlassCard";
import { NeonButton } from "@/components/ui/NeonButton";
import { 
  getRewardsAction, 
  createRewardAction, 
  deleteRewardAction, 
  redeemRewardAction 
} from "@/app/actions/questActions";
import { Coins, Lock, Plus, Trash2, X, Award } from "lucide-react";
import { useState, useEffect } from "react";

interface DbReward {
  id: string;
  title: string;
  description: string | null;
  price: number;
  xp: number;
  rarity: string;
}

const DEFAULT_REWARDS = [
  { title: "Vale Massagem", price: 100, xp: 10, rarity: "COMMON", description: "Uma massagem relaxante de 15 minutos." },
  { title: "Escolher o Filme", price: 150, xp: 15, rarity: "RARE", description: "O parceiro escolhe o filme e a pipoca sem reclamações." },
  { title: "Date Surpresa", price: 500, xp: 50, rarity: "EPIC", description: "Um encontro surpresa planejado inteiramente pelo parceiro." },
];

export default function StorePage() {
  const { user, couple, refreshAuth, loading: authLoading } = useAuth();
  const [rewards, setRewards] = useState<DbReward[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  // Form State
  const [showModal, setShowModal] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newPrice, setNewPrice] = useState(100);
  const [newXp, setNewXp] = useState(10);
  const [newRarity, setNewRarity] = useState("COMMON");
  const [newDescription, setNewDescription] = useState("");

  // Delete State
  const [rewardToDelete, setRewardToDelete] = useState<string | null>(null);
  const [rewardTitleToDelete, setRewardTitleToDelete] = useState<string>("");

  const fetchRewards = async () => {
    if (!couple) return;
    setLoading(true);
    const res = await getRewardsAction(couple.id);
    if (res.success && res.rewards) {
      if (res.rewards.length === 0) {
        for (const def of DEFAULT_REWARDS) {
          await createRewardAction(couple.id, def.title, def.description, def.price, def.rarity, def.xp);
        }
        const refetched = await getRewardsAction(couple.id);
        if (refetched.success && refetched.rewards) {
          setRewards(refetched.rewards);
        }
      } else {
        setRewards(res.rewards);
      }
    }
    setLoading(false);
  };

  useEffect(() => {
    if (couple) {
      fetchRewards();
    }
  }, [couple]);

  const handleCreateReward = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!couple || actionLoading || !newTitle.trim()) return;

    // Garante o limite de XP entre 0 e 50
    const clampedXp = Math.max(0, Math.min(50, newXp));
    setActionLoading(true);

    const res = await createRewardAction(
      couple.id,
      newTitle,
      newDescription,
      newPrice,
      newRarity,
      clampedXp
    );

    if (res.success) {
      setShowModal(false);
      setNewTitle("");
      setNewDescription("");
      setNewPrice(100);
      setNewXp(10);
      setNewRarity("COMMON");
      await fetchRewards();
    } else {
      alert("Erro ao criar prêmio: " + res.error);
    }
    setActionLoading(false);
  };

  const handleDeleteReward = async (id: string) => {
    if (actionLoading) return;
    setActionLoading(true);

    const res = await deleteRewardAction(id);
    if (res.success) {
      setRewards(rewards.filter((r) => r.id !== id));
      setRewardToDelete(null);
      setRewardTitleToDelete("");
    } else {
      alert("Erro ao deletar.");
    }
    setActionLoading(false);
  };

  const triggerDeleteConfirmation = (id: string, title: string) => {
    setRewardToDelete(id);
    setRewardTitleToDelete(title);
  };

  const handleRedeem = async (id: string, price: number, xpReward: number) => {
    if (!couple || !user || actionLoading) return;
    setActionLoading(true);

    const res = await redeemRewardAction(couple.id, id, price, xpReward, user.id);
    if (res.success) {
      alert("Prêmio resgatado e XP creditado!");
      await refreshAuth();
      await fetchRewards();
    } else {
      alert("Erro ao resgatar: " + res.error);
    }
    setActionLoading(false);
  };

  if (authLoading) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-screen bg-[var(--color-love-bg)]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[var(--color-love-neon)]" />
      </div>
    );
  }

  if (!couple) return null;

  return (
    <main className="flex-1 p-6 max-w-4xl mx-auto w-full flex flex-col gap-8 pb-24 relative">
      <header className="flex justify-between items-center mt-4">
        <div>
          <h1 className="text-3xl font-bold">Loja do Casal</h1>
          <p className="text-sm text-gray-400 mt-1">Crie e resgate prêmios personalizados.</p>
        </div>
        <div className="flex items-center gap-3">
          <GlassCard className="py-2 px-4 flex items-center gap-2" glowColor="amber">
            <Coins size={20} className="text-[var(--color-love-coin)]" />
            <span className="font-bold">{user ? user.loveCoins : 0}</span>
          </GlassCard>

          <button 
            onClick={() => setShowModal(true)}
            className="w-10 h-10 rounded-full bg-[var(--color-love-neon)]/20 border border-[var(--color-love-neon)] flex items-center justify-center text-[var(--color-love-neon)] hover:scale-105 transition-all shadow-[0_0_10px_rgba(244,63,94,0.3)] cursor-pointer"
          >
            <Plus size={20} />
          </button>
        </div>
      </header>

      {/* Lista de Prêmios */}
      {loading ? (
        <div className="flex justify-center p-12">
          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[var(--color-love-neon)]" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {rewards.map((reward) => (
            <GlassCard key={reward.id} className="flex flex-col gap-4 relative group" glowColor={reward.rarity === "EPIC" ? "purple" : (reward.rarity === "RARE" ? "cyan" : "none")}>
              {/* Botão de Excluir */}
              <button 
                onClick={() => triggerDeleteConfirmation(reward.id, reward.title)}
                className="absolute top-4 right-4 text-gray-500 hover:text-red-400 opacity-60 hover:opacity-100 transition-opacity cursor-pointer z-10"
              >
                <Trash2 size={16} />
              </button>

              <div className="flex justify-between items-start pr-6">
                <div>
                  <h3 className="text-xl font-bold leading-tight">{reward.title}</h3>
                  <span className={`text-[10px] font-extrabold tracking-wider ${
                    reward.rarity === "EPIC" ? "text-[var(--color-love-magic)]" : 
                    reward.rarity === "RARE" ? "text-[var(--color-love-xp)]" : 
                    "text-gray-300"
                  }`}>
                    {reward.rarity}
                  </span>
                  {reward.description && (
                    <p className="text-xs text-gray-400 mt-2 max-w-sm">{reward.description}</p>
                  )}
                </div>
                
                <div className="text-right flex flex-col items-end gap-1">
                  <div className="flex items-center gap-1 font-bold text-[var(--color-love-coin)]">
                    <Coins size={16} />
                    {reward.price}
                  </div>
                  {reward.xp > 0 && (
                    <div className="flex items-center gap-1 text-[10px] font-bold text-[var(--color-love-xp)]">
                      <Award size={12} />
                      +{reward.xp} XP
                    </div>
                  )}
                </div>
              </div>
              
              <NeonButton 
                variant={user && user.loveCoins >= reward.price ? "primary" : "secondary"} 
                disabled={!user || user.loveCoins < reward.price || actionLoading}
                onClick={() => handleRedeem(reward.id, reward.price, reward.xp)}
                className="mt-auto w-full flex justify-center items-center gap-2"
              >
                {user && user.loveCoins >= reward.price ? (
                  actionLoading ? "Processando..." : "Resgatar"
                ) : (
                  <><Lock size={16}/> Saldo Insuficiente</>
                )}
              </NeonButton>
            </GlassCard>
          ))}
        </div>
      )}

      {/* Modal para Adicionar Prêmio */}
      {showModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
          <GlassCard className="w-full max-w-md p-6 relative flex flex-col gap-4" glowColor="pink">
            <button 
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>

            <h2 className="text-2xl font-bold">Novo Prêmio</h2>
            <p className="text-xs text-gray-400">Cadastre uma ação ou item para resgate do casal.</p>

            <form onSubmit={handleCreateReward} className="flex flex-col gap-4 mt-2">
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold uppercase text-gray-400">Título</label>
                <input 
                  type="text" 
                  required
                  placeholder="Ex: Jantar fora, cafuné de 20min..."
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[var(--color-love-neon)] focus:ring-1 focus:ring-[var(--color-love-neon)] text-sm"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold uppercase text-gray-400">Descrição (Opcional)</label>
                <textarea 
                  placeholder="Regras ou detalhes do prêmio..."
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[var(--color-love-neon)] focus:ring-1 focus:ring-[var(--color-love-neon)] text-sm h-20 resize-none"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold uppercase text-gray-400">Preço (Coins)</label>
                  <input 
                    type="number" 
                    required
                    min={10}
                    value={newPrice}
                    onChange={(e) => setNewPrice(Number(e.target.value))}
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[var(--color-love-neon)] focus:ring-1 focus:ring-[var(--color-love-neon)] text-sm w-full"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold uppercase text-gray-400">XP (0 - 50)</label>
                  <input 
                    type="number" 
                    required
                    min={0}
                    max={50}
                    value={newXp}
                    onChange={(e) => setNewXp(Number(e.target.value))}
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[var(--color-love-neon)] focus:ring-1 focus:ring-[var(--color-love-neon)] text-sm w-full"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold uppercase text-gray-400">Raridade</label>
                  <select 
                    value={newRarity}
                    onChange={(e) => setNewRarity(e.target.value)}
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[var(--color-love-neon)] focus:ring-1 focus:ring-[var(--color-love-neon)] text-sm w-full"
                  >
                    <option value="COMMON" className="bg-[#121212]">Comum</option>
                    <option value="RARE" className="bg-[#121212]">Raro</option>
                    <option value="EPIC" className="bg-[#121212]">Épico</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-4 mt-2">
                <NeonButton type="submit" disabled={actionLoading} className="flex-1 py-3 text-sm">
                  {actionLoading ? "Salvando..." : "Salvar Prêmio"}
                </NeonButton>
                <NeonButton 
                  type="button" 
                  variant="secondary"
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-3 text-sm"
                >
                  Cancelar
                </NeonButton>
              </div>
            </form>
          </GlassCard>
        </div>
      )}

      {/* Modal de Confirmação de Deleção */}
      {rewardToDelete && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
          <GlassCard className="w-full max-w-sm p-6 relative flex flex-col gap-4 text-center" glowColor="purple">
            <h2 className="text-xl font-bold">Excluir Prêmio?</h2>
            <p className="text-sm text-gray-300">
              Tem certeza que deseja excluir o prêmio <strong className="text-white">"{rewardTitleToDelete}"</strong>?
            </p>
            <p className="text-xs text-gray-500">Essa ação não poderá ser desfeita.</p>

            <div className="flex gap-4 mt-2">
              <NeonButton 
                onClick={() => handleDeleteReward(rewardToDelete)} 
                disabled={actionLoading} 
                className="flex-1 py-3 text-sm" 
                style={{ backgroundColor: "#ef4444", color: "#fff" }}
              >
                {actionLoading ? "Excluindo..." : "Confirmar"}
              </NeonButton>
              <NeonButton 
                type="button" 
                variant="secondary"
                onClick={() => { setRewardToDelete(null); setRewardTitleToDelete(""); }}
                className="flex-1 py-3 text-sm"
              >
                Cancelar
              </NeonButton>
            </div>
          </GlassCard>
        </div>
      )}
    </main>
  );
}
