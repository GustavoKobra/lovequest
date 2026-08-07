"use client";

import { useAuth } from "@/context/AuthContext";
import { GlassCard } from "@/components/ui/GlassCard";
import { NeonButton } from "@/components/ui/NeonButton";
import { 
  getPendingApprovalsAction, 
  approveUserMissionAction, 
  rejectUserMissionAction,
  submitMissionForApprovalAction
} from "@/app/actions/questActions";
import { MISSIONS_LIST, MissionData } from "@/lib/missionsData";
import { Check, X, ShieldAlert, Award, Compass, Heart } from "lucide-react";
import { useState, useEffect } from "react";

interface PendingMission {
  id: string;
  mission: {
    title: string;
    xpReward: number;
    coinReward: number;
  };
  completedBy: string;
}

function getDailyMissions(missionsList: MissionData[]) {
  if (!missionsList || missionsList.length <= 5) return missionsList || [];
  
  const today = new Date();
  const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000);
  
  let seed = dayOfYear + today.getFullYear();
  const shuffled = [...missionsList];
  
  for (let i = shuffled.length - 1; i > 0; i--) {
    seed = (1103515245 * seed + 12345) % 2147483648;
    const j = Math.abs(seed) % (i + 1);
    const temp = shuffled[i];
    shuffled[i] = shuffled[j];
    shuffled[j] = temp;
  }
  
  return shuffled.slice(0, 5);
}

export default function MissionsPage() {
  const { user, couple, refreshAuth, loading: authLoading } = useAuth();
  const [dailyMissions, setDailyMissions] = useState<MissionData[]>([]);

  useEffect(() => {
    if (MISSIONS_LIST) {
      const selected = getDailyMissions(MISSIONS_LIST);
      setDailyMissions(selected);
    }
  }, []);
  
  // Tab control
  const [activeTab, setActiveTab] = useState<"mural" | "aprovacoes">("mural");
  
  // States
  const [pending, setPending] = useState<PendingMission[]>([]);
  const [loadingPending, setLoadingPending] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  const fetchPending = async () => {
    if (!couple) return;
    setLoadingPending(true);
    const res = await getPendingApprovalsAction(couple.id);
    if (res.success && res.pending) {
      const formatted = res.pending.map((item: any) => ({
        id: item.id,
        mission: {
          title: item.mission?.title || "Missão customizada",
          xpReward: item.mission?.xpReward || 100,
          coinReward: item.mission?.coinReward || 20,
        },
        completedBy: item.completedBy,
      }));
      setPending(formatted);
    }
    setLoadingPending(false);
  };

  useEffect(() => {
    if (couple) {
      fetchPending();
    }
  }, [couple, activeTab]);

  const handleCompleteMission = async (mission: MissionData) => {
    if (!couple || !user || actionLoading) return;
    setActionLoading(true);

    const res = await submitMissionForApprovalAction(
      couple.id,
      user.id,
      mission.id,
      mission.title,
      mission.xp,
      mission.coins
    );

    if (res.success) {
      alert("Missão enviada para a aprovação do seu parceiro! Quando ele aceitar, o XP e moedas serão liberados.");
    } else {
      alert(res.error || "Erro ao enviar missão.");
    }
    setActionLoading(false);
  };

  const handleApprove = async (id: string, xp: number, coins: number) => {
    if (!couple || actionLoading) return;
    setActionLoading(true);
    const res = await approveUserMissionAction(id, couple.id, xp, coins);
    if (res.success) {
      await refreshAuth();
      setPending(pending.filter((p) => p.id !== id));
      alert("Missão aprovada! Recompensas creditadas ao casal.");
    } else {
      alert("Erro ao aprovar missão.");
    }
    setActionLoading(false);
  };

  const handleReject = async (id: string) => {
    if (actionLoading) return;
    setActionLoading(true);
    const res = await rejectUserMissionAction(id);
    if (res.success) {
      setPending(pending.filter((p) => p.id !== id));
      alert("Missão rejeitada.");
    } else {
      alert("Erro ao rejeitar missão.");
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

  if (!couple || !user) return null;

  return (
    <main className="flex-1 p-6 max-w-4xl mx-auto w-full flex flex-col gap-8 pb-24">
      <header className="mt-4 text-center">
        <h1 className="text-3xl font-bold flex items-center justify-center gap-2">
          <Compass className="text-[var(--color-love-neon)]" />
          Central de Missões
        </h1>
        <p className="text-gray-400 mt-2">Escolha missões para fazer pelo seu amor ou aprove as dele.</p>
        
        {/* Toggle de Abas */}
        <div className="flex justify-center mt-6 bg-white/5 p-1 rounded-xl border border-white/5 max-w-sm mx-auto">
          <button 
            onClick={() => setActiveTab("mural")}
            className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all cursor-pointer ${
              activeTab === "mural" ? "bg-[var(--color-love-neon)] text-white shadow" : "text-gray-400 hover:text-white"
            }`}
          >
            Mural
          </button>
          <button 
            onClick={() => setActiveTab("aprovacoes")}
            className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all flex justify-center items-center gap-1 cursor-pointer ${
              activeTab === "aprovacoes" ? "bg-[var(--color-love-neon)] text-white shadow" : "text-gray-400 hover:text-white"
            }`}
          >
            Aprovações
            {pending.length > 0 && (
              <span className="bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center animate-pulse">
                {pending.length}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* ABA MURAL */}
      {activeTab === "mural" && (
        <div className="flex flex-col gap-4">
          {dailyMissions.map((mission) => (
            <GlassCard key={mission.id} className="flex justify-between items-center group hover:bg-white/5 transition-colors p-6" glowColor="none">
              <div className="flex gap-4 items-center pr-4">
                <div className="bg-white/10 p-3 rounded-xl">
                  <Heart size={24} className="text-[var(--color-love-neon)]" />
                </div>
                <div>
                  <h3 className="text-lg font-bold leading-snug">{mission.title}</h3>
                  <p className="text-xs text-gray-400 mt-1">{mission.description}</p>
                  <div className="flex gap-2 mt-2">
                    <span className="text-[10px] bg-white/5 border border-white/10 px-2 py-0.5 rounded text-gray-300 font-bold uppercase">{mission.category}</span>
                    <span className="text-[10px] bg-white/5 border border-white/10 px-2 py-0.5 rounded text-gray-300 font-bold uppercase">{mission.difficulty}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col items-end gap-3 shrink-0">
                <div className="text-right">
                  <div className="text-sm font-bold text-[var(--color-love-xp)]">+{mission.xp} XP</div>
                  <div className="text-xs text-gray-500">+{mission.coins} Coins</div>
                </div>
                <NeonButton 
                  onClick={() => handleCompleteMission(mission)}
                  disabled={actionLoading}
                  className="py-2 px-4 text-xs"
                >
                  Concluir
                </NeonButton>
              </div>
            </GlassCard>
          ))}
        </div>
      )}

      {/* ABA APROVAÇÕES */}
      {activeTab === "aprovacoes" && (
        <div className="flex flex-col gap-4">
          {loadingPending ? (
            <div className="flex justify-center p-12">
              <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[var(--color-love-neon)]" />
            </div>
          ) : pending.length === 0 ? (
            <GlassCard className="text-center p-12">
              <h3 className="text-xl text-gray-400 font-bold">Tudo limpo por aqui!</h3>
              <p className="text-sm text-gray-500 mt-2">Seu parceiro não tem nenhuma missão aguardando validação no momento.</p>
            </GlassCard>
          ) : (
            pending.map((item) => {
              // Impede que o próprio usuário aprove suas missões
              const isOwnMission = item.completedBy === user.id;

              return (
                <GlassCard key={item.id} className="flex flex-col gap-4" glowColor="cyan">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-bold">{item.mission.title}</h3>
                      <p className="text-sm text-gray-400">
                        {isOwnMission ? "Aguardando validação do seu parceiro." : "Seu parceiro completou esta missão!"}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold text-[var(--color-love-xp)]">+{item.mission.xpReward} XP</div>
                      <div className="text-sm font-bold text-[var(--color-love-coin)]">+{item.mission.coinReward} Coins</div>
                    </div>
                  </div>
                  
                  {!isOwnMission && (
                    <div className="flex gap-4 mt-2">
                      <NeonButton 
                        variant="primary" 
                        className="flex-1 flex justify-center items-center gap-2"
                        onClick={() => handleApprove(item.id, item.mission.xpReward, item.mission.coinReward)}
                        disabled={actionLoading}
                      >
                        <Check size={20} /> Aprovar
                      </NeonButton>
                      
                      <NeonButton 
                        variant="secondary" 
                        className="flex-1 flex justify-center items-center gap-2 text-red-400 border-red-500/30 hover:bg-red-500/10"
                        onClick={() => handleReject(item.id)}
                        disabled={actionLoading}
                      >
                        <X size={20} /> Rejeitar
                      </NeonButton>
                    </div>
                  )}
                </GlassCard>
              );
            })
          )}
        </div>
      )}
    </main>
  );
}
