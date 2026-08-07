"use client";

import { useAuth } from "@/context/AuthContext";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { GlassCard } from "@/components/ui/GlassCard";
import { NeonButton } from "@/components/ui/NeonButton";
import { completeDailyChallengeAction } from "@/app/actions/questActions";
import { DAILY_CHALLENGES } from "@/lib/missionsData";
import { 
  sendSecretMessageAction, 
  getPendingSecretMessagesAction, 
  deleteSecretMessageAction, 
  triggerAlertAction, 
  getPendingAlertsAction, 
  resolveAlertAction 
} from "@/app/actions/secretActions";
import { supabase } from "@/lib/supabase";
import { 
  Heart, 
  Coins, 
  Flame, 
  Trophy, 
  CalendarHeart, 
  LogOut,
  AlertCircle,
  Send,
  Image as ImageIcon,
  Calendar,
  Clock,
  Sparkles,
  Bell,
  X,
  MessageCircle,
  AlertTriangle
} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { ProfileModal } from "@/components/ui/ProfileModal";

export default function Dashboard() {
  const { user, couple, refreshAuth, loading, logout } = useAuth();
  const [claiming, setClaiming] = useState(false);
  const [claimedToday, setClaimedToday] = useState(false);

  // --- MENSAGENS SECRETAS STATE ---
  const [showSecretModal, setShowSecretModal] = useState(false);
  const [secretText, setSecretText] = useState("");
  const [secretPhoto, setSecretPhoto] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [scheduledDate, setScheduledDate] = useState("");
  const [sendingSecret, setSendingSecret] = useState(false);
  
  const [receivedMessages, setReceivedMessages] = useState<any[]>([]);
  const [activeMessage, setActiveMessage] = useState<any | null>(null);
  const [messageOpen, setMessageOpen] = useState(false);
  
  // --- ALERTAS STATE ---
  const [activeAlerts, setActiveAlerts] = useState<any[]>([]);
  const [showAlertModal, setShowAlertModal] = useState(false);
  const [sendingAlert, setSendingAlert] = useState(false);
  
  // --- PERFIL & CONQUISTAS STATE ---
  const [showProfileModal, setShowProfileModal] = useState(false);
  
  // Refs para evitar notificações duplicadas do navegador
  const notifiedMessageIds = useRef<Set<string>>(new Set());
  const notifiedAlertIds = useRef<Set<string>>(new Set());

  const triggerBrowserNotification = (title: string, body: string) => {
    if (typeof window !== "undefined" && "Notification" in window) {
      if (Notification.permission === "granted") {
        try {
          new Notification(title, {
            body,
            icon: "/heart-icon.png"
          });
        } catch (err) {
          console.error("Erro ao disparar notificação:", err);
        }
      }
    }
  };

  const checkSecretsAndAlerts = async () => {
    if (!couple || !user) return;
    
    // 1. Checa mensagens secretas pendentes
    const msgRes = await getPendingSecretMessagesAction(couple.id, user.id);
    if (msgRes.success && msgRes.messages) {
      setReceivedMessages(msgRes.messages);
      
      // Notifica novas mensagens recebidas
      msgRes.messages.forEach((msg: any) => {
        if (!notifiedMessageIds.current.has(msg.id)) {
          notifiedMessageIds.current.add(msg.id);
          triggerBrowserNotification(
            "Mensagem Secreta Recebida! 🤫",
            "Você tem um segredo de visualização única do seu amor disponível para abrir."
          );
        }
      });
    }

    // 2. Checa alertas pendentes
    const alertRes = await getPendingAlertsAction(couple.id, user.id);
    if (alertRes.success && alertRes.alerts) {
      setActiveAlerts(alertRes.alerts);
      
      // Notifica novos alertas recebidos
      alertRes.alerts.forEach((alt: any) => {
        if (!notifiedAlertIds.current.has(alt.id)) {
          notifiedAlertIds.current.add(alt.id);
          
          let alertTypeName = alt.type.toUpperCase();
          if (alt.type === "devil") alertTypeName = "😈 PICANTE";
          else if (alt.type === "dr") alertTypeName = "⚡ D.R.";
          else if (alt.type === "grude") alertTypeName = "🧸 GRUDE";
          else if (alt.type === "carinho") alertTypeName = "❤️ CARINHO";
          else if (alt.type === "massagem") alertTypeName = "💆 MASSAGEM";
          else if (alt.type === "fome") alertTypeName = "🍕 FOME";
          else if (alt.type === "saudade") alertTypeName = "😭 SAUDADE";

          triggerBrowserNotification(
            `⚠️ ALERTA DE ${alertTypeName}!`,
            "Seu parceiro está solicitando sua atenção no LoveQuest!"
          );
        }
      });
    }
  };

  useEffect(() => {
    if (loading || !couple || !user) return;
    
    // Solicita permissão de notificação
    if (typeof window !== "undefined" && "Notification" in window) {
      if (Notification.permission === "default") {
        Notification.requestPermission();
      }
    }

    // Executa checagem imediata e depois a cada 6s
    checkSecretsAndAlerts();
    const interval = setInterval(checkSecretsAndAlerts, 6000);
    return () => clearInterval(interval);
  }, [couple, user, loading]);

  const handlePhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingPhoto(true);
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random()}.${fileExt}`;
      const filePath = `secret-messages/${fileName}`;

      const { data, error } = await supabase.storage
        .from('media')
        .upload(filePath, file);

      if (error) throw error;

      const { data: { publicUrl } } = supabase.storage
        .from('media')
        .getPublicUrl(filePath);

      setPhotoPreview(publicUrl);
      setSecretPhoto(file);
    } catch (error: any) {
      alert("Erro ao enviar foto para o Supabase Storage: " + error.message);
    } finally {
      setUploadingPhoto(false);
    }
  };

  const handleSendSecret = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!couple || !user || (!secretText.trim() && !photoPreview)) return;

    setSendingSecret(true);
    const res = await sendSecretMessageAction(
      couple.id,
      user.id,
      secretText,
      photoPreview,
      scheduledDate || null
    );

    if (res.success) {
      setSecretText("");
      setSecretPhoto(null);
      setPhotoPreview(null);
      setScheduledDate("");
      alert("Segredo enviado com sucesso! 🤫");
    } else {
      alert("Erro ao enviar segredo: " + res.error);
    }
    setSendingSecret(false);
  };

  const handleOpenMessage = (msg: any) => {
    setActiveMessage(msg);
    setMessageOpen(true);
  };

  const handleCloseMessage = async () => {
    if (!activeMessage) return;
    
    // Deleta a mensagem do banco imediatamente após visualização
    await deleteSecretMessageAction(activeMessage.id);
    setMessageOpen(false);
    setActiveMessage(null);
    await checkSecretsAndAlerts(); // atualiza lista
  };

  const handleTriggerAlert = async (type: string) => {
    if (!couple || !user || sendingAlert) return;
    setSendingAlert(true);

    const res = await triggerAlertAction(couple.id, user.id, type);
    if (res.success) {
      setShowAlertModal(false);
      alert("Alerta disparado com sucesso no celular do seu amor! 🚨");
    } else {
      alert("Erro ao disparar alerta: " + res.error);
    }
    setSendingAlert(false);
  };

  const handleResolveAlert = async (alertId: string) => {
    if (!couple) return;
    const res = await resolveAlertAction(alertId, couple.id);
    if (res.success) {
      alert("Alerta resolvido com sucesso! Sintonia do casal fortalecida: +10 XP!");
      await refreshAuth();
      await checkSecretsAndAlerts();
    } else {
      alert("Erro ao resolver alerta.");
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-screen bg-[var(--color-love-bg)]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[var(--color-love-neon)]" />
      </div>
    );
  }

  if (!couple || !user) {
    return null; // O AuthProvider tratará o redirecionamento
  }

  const maxXp = couple.level * 500;
  const progressPercent = Math.min((couple.jointXp / maxXp) * 100, 100);

  const getDailyChallenge = () => {
    if (!DAILY_CHALLENGES || DAILY_CHALLENGES.length === 0) {
      return { title: "Deixe um bilhetinho!", description: "Escreva um post-it carinhoso e esconda nas coisas do seu amor hoje." };
    }
    const today = new Date();
    const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000);
    const index = dayOfYear % DAILY_CHALLENGES.length;
    return DAILY_CHALLENGES[index];
  };
  const dailyChallenge = getDailyChallenge();

  const handleCompleteDaily = async () => {
    if (claiming || claimedToday) return;
    setClaiming(true);
    
    const res = await completeDailyChallengeAction(couple.id, 50, 10, user.id);
    if (res.success) {
      setClaimedToday(true);
      await refreshAuth();
    } else {
      alert("Erro ao resgatar o desafio: " + res.error);
    }
    setClaiming(false);
  };

  return (
    <main className="flex-1 p-6 max-w-4xl mx-auto w-full flex flex-col gap-8 pb-24 relative">
      
      {/* HEADER: Level e Perfil */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-4">
        <div 
          onClick={() => setShowProfileModal(true)}
          className="flex items-center gap-4 cursor-pointer hover:opacity-90 transition-all group"
          title="Clique para expandir seu Perfil & Conquistas"
        >
          <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-[var(--color-love-neon)] to-[var(--color-love-magic)] p-1 shadow-[0_0_15px_rgba(244,63,94,0.4)] group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-[var(--color-love-card)] rounded-full border-2 border-transparent flex items-center justify-center">
              <Heart size={24} className="text-[var(--color-love-neon)] fill-[var(--color-love-neon)]" />
            </div>
          </div>
          <div>
            <h1 className="text-xl font-bold flex items-center gap-2">
              Lvl {couple.level}
              <span className="text-[10px] bg-amber-500/20 text-amber-400 font-bold px-2 py-0.5 rounded-full border border-amber-500/30">
                Ver Perfil 🏆
              </span>
            </h1>
            <div className="flex items-center gap-2">
              <p className="text-sm text-gray-400">Olá, {user.name}!</p>
              <button 
                onClick={(e) => { e.stopPropagation(); logout(); }} 
                className="text-gray-500 hover:text-red-400 transition-colors cursor-pointer"
                title="Sair"
              >
                <LogOut size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* Ícones de Ação e Saldo no Cabeçalho */}
        <div className="flex items-center gap-3 self-end sm:self-auto">
          {/* Botão Ver Perfil & Conquistas 🏆 */}
          <button
            onClick={() => setShowProfileModal(true)}
            className="w-10 h-10 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 hover:scale-105 hover:bg-amber-500/20 active:scale-95 transition-all shadow-[0_0_10px_rgba(245,158,11,0.15)] cursor-pointer"
            title="Ver Perfil & Conquistas"
          >
            <Trophy size={18} />
          </button>

          {/* Botão Disparar Alerta 🚨 */}
          <button
            onClick={() => setShowAlertModal(true)}
            className="w-10 h-10 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 hover:scale-105 hover:bg-red-500/20 active:scale-95 transition-all shadow-[0_0_10px_rgba(239,68,68,0.15)] cursor-pointer"
            title="Disparar Alerta"
          >
            <Bell size={18} className="animate-swing" />
          </button>

          {/* Botão Enviar Segredo 🤫 */}
          <button
            onClick={() => setShowSecretModal(true)}
            className="w-10 h-10 rounded-full bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 hover:scale-105 hover:bg-purple-500/20 active:scale-95 transition-all shadow-[0_0_10px_rgba(168,85,247,0.15)] cursor-pointer"
            title="Enviar Segredo"
          >
            <MessageCircle size={18} />
          </button>

          {/* Saldo de Moedas */}
          <GlassCard className="py-2 px-4 flex items-center gap-2" glowColor="amber">
            <Coins size={18} className="text-[var(--color-love-coin)]" />
            <span className="font-bold text-sm">{user.loveCoins}</span>
          </GlassCard>
        </div>
      </header>

      {/* SEÇÃO DE ALERTAS ATIVOS DO PARCEIRO */}
      {activeAlerts.length > 0 && (
        <section className="flex flex-col gap-3">
          {activeAlerts.map((alertItem: any) => {
            const partnerName = (couple as any)?.users?.find((u: any) => u.id === alertItem.senderId)?.name || "Seu amor";
            
            let alertBg = "from-red-950/40 to-pink-950/40 border-[var(--color-love-neon)] shadow-[0_0_15px_rgba(244,63,94,0.3)]";
            let alertText = "text-pink-400";
            let alertDesc = "Dê atenção especial para o seu amor agora!";
            let alertTitle = "Alerta Ativado!";
            let alertIcon = <AlertTriangle className="text-[var(--color-love-neon)] animate-bounce" />;

            if (alertItem.type === "grude") {
              alertBg = "from-amber-950/40 to-yellow-950/40 border-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.3)]";
              alertText = "text-amber-400";
              alertTitle = "🧸 ALERTA DE GRUDE!";
              alertDesc = `${partnerName} está com saudades e quer um abraço bem apertado de 1 minuto!`;
            } else if (alertItem.type === "carinho") {
              alertBg = "from-pink-950/40 to-rose-950/40 border-pink-400 shadow-[0_0_15px_rgba(244,63,94,0.3)]";
              alertText = "text-pink-400";
              alertTitle = "❤️ ALERTA DE CARINHO!";
              alertDesc = `${partnerName} quer receber cafuné e carícias agora.`;
            } else if (alertItem.type === "devil") {
              alertBg = "from-purple-950/40 to-violet-950/40 border-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.3)]";
              alertText = "text-purple-400";
              alertTitle = "😈 ALERTA PICANTE!";
              alertDesc = `${partnerName} ativou o alerta picante... Clima quente detectado!`;
            } else if (alertItem.type === "massagem") {
              alertBg = "from-cyan-950/40 to-teal-950/40 border-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.3)]";
              alertText = "text-cyan-400";
              alertTitle = "💆 ALERTA DE MASSAGEM!";
              alertDesc = `${partnerName} está tenso(a) e precisa de uma massagem relaxante nas costas.`;
            } else if (alertItem.type === "fome") {
              alertBg = "from-orange-950/40 to-amber-950/40 border-orange-500 shadow-[0_0_15px_rgba(249,115,22,0.3)]";
              alertText = "text-orange-400";
              alertTitle = "🍕 ALERTA DE FOME!";
              alertDesc = `${partnerName} está com fome. Que tal pedirem algo juntos ou cozinharem?`;
            } else if (alertItem.type === "saudade") {
              alertBg = "from-blue-950/40 to-indigo-950/40 border-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.3)]";
              alertText = "text-blue-400";
              alertTitle = "😭 ALERTA DE SAUDADE!";
              alertDesc = `${partnerName} está sentindo muito a sua falta hoje!`;
            } else if (alertItem.type === "dr") {
              alertBg = "from-slate-950/50 to-zinc-950/50 border-red-600 shadow-[0_0_15px_rgba(220,38,38,0.3)] animate-pulse";
              alertText = "text-red-500 font-extrabold";
              alertTitle = "⚡ ALERTA DE D.R.!";
              alertDesc = `${partnerName} sinalizou que vocês precisam ter uma conversa séria.`;
            }

            return (
              <GlassCard key={alertItem.id} className={`flex flex-col sm:flex-row justify-between items-center gap-4 p-5 bg-gradient-to-r border ${alertBg}`}>
                <div className="flex gap-4 items-center">
                  <div className="shrink-0">{alertIcon}</div>
                  <div>
                    <h3 className={`font-black text-md ${alertText}`}>{alertTitle}</h3>
                    <p className="text-xs text-gray-300 leading-relaxed mt-0.5">{alertDesc}</p>
                  </div>
                </div>
                <NeonButton 
                  onClick={() => handleResolveAlert(alertItem.id)}
                  className="text-xs py-2 px-4 shrink-0"
                  variant="primary"
                >
                  Resolver Alerta (+10 XP)
                </NeonButton>
              </GlassCard>
            );
          })}
        </section>
      )}

      {/* SEÇÃO DE MENSAGENS SECRETAS RECEBIDAS (VISUALIZAÇÃO ÚNICA) */}
      {receivedMessages.length > 0 && (
        <section className="flex flex-col gap-3">
          <GlassCard className="flex flex-col sm:flex-row justify-between items-center gap-4 p-5 bg-gradient-to-r from-purple-950/30 to-pink-950/30 border-purple-500/50 shadow-[0_0_20px_rgba(168,85,247,0.25)] animate-pulse" glowColor="purple">
            <div className="flex gap-4 items-center">
              <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400 shrink-0">
                <Bell className="animate-bounce" size={20} />
              </div>
              <div>
                <h3 className="font-black text-md text-purple-400">Você tem {receivedMessages.length} segredo{receivedMessages.length > 1 ? "s" : ""} de seu amor! 🤫</h3>
                <p className="text-xs text-gray-300 leading-relaxed mt-0.5">Mensagem de visualização única. Abra para revelar, depois sumirá para sempre!</p>
              </div>
            </div>
            <NeonButton 
              onClick={() => handleOpenMessage(receivedMessages[0])}
              className="text-xs py-2 px-4 shrink-0"
              style={{ backgroundColor: "#a855f7" }}
            >
              Abrir Segredo
            </NeonButton>
          </GlassCard>
        </section>
      )}

      {/* BARRA DE PROGRESSO */}
      <section className="flex flex-col gap-2">
        <div className="flex justify-between text-sm font-bold text-gray-300">
          <span>XP {couple.jointXp}</span>
          <span>{maxXp} XP</span>
        </div>
        <ProgressBar progress={progressPercent} colorClass="bg-[var(--color-love-xp)]" />
      </section>

      {/* DESAFIO DIÁRIO */}
      <section>
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <CalendarHeart className="text-[var(--color-love-neon)]" />
          Desafio Diário
        </h2>
        <GlassCard glowColor="pink" className="flex flex-col items-center text-center p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-love-neon)]/10 blur-[50px] rounded-full pointer-events-none" />
          <Trophy size={48} className="text-[var(--color-love-neon)] mb-4" />
          <h3 className="text-2xl font-bold mb-2">{dailyChallenge.title}</h3>
          <p className="text-gray-300 mb-6 max-w-sm">
            {dailyChallenge.description}
          </p>
          
          <div className="flex gap-4 mb-6">
            <div className="bg-white/5 rounded-lg px-3 py-1 text-sm font-bold text-[var(--color-love-xp)]">+50 XP</div>
            <div className="bg-white/5 rounded-lg px-3 py-1 text-sm font-bold text-[var(--color-love-coin)]">+10 Coins</div>
          </div>

          <NeonButton 
            onClick={handleCompleteDaily} 
            disabled={claiming || claimedToday}
            variant={claimedToday ? "secondary" : "primary"}
          >
            {claiming ? "Reivindicando..." : claimedToday ? "Concluído Hoje!" : "Marcar como Concluído"}
          </NeonButton>
        </GlassCard>
      </section>


      {/* MISSÕES DISPONÍVEIS */}
      <section>
        <h2 className="text-xl font-bold mb-4">Mural do Amor</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <GlassCard className="flex justify-between items-center group cursor-pointer hover:bg-white/5 transition-colors">
            <div className="flex gap-4 items-center">
              <div className="bg-white/10 p-3 rounded-xl group-hover:bg-[var(--color-love-magic)]/20 transition-colors">
                <Heart size={24} className="text-[var(--color-love-magic)]" />
              </div>
              <div>
                <h4 className="font-bold">Café na Cama</h4>
                <span className="text-xs text-gray-400">Carinho</span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm font-bold text-[var(--color-love-xp)]">+150 XP</div>
              <div className="text-xs text-gray-500">+30 Coins</div>
            </div>
          </GlassCard>
        </div>
      </section>



      {/* MODAL MURAL DE SEBREDOS (ENVIAR) */}
      {showSecretModal && (
        <div className="fixed inset-0 bg-black/75 flex items-center justify-center p-4 z-50 backdrop-blur-sm animate-fade-in">
          <GlassCard className="w-full max-w-md p-6 relative flex flex-col gap-4 border-purple-500/30" glowColor="purple">
            <button
              onClick={() => setShowSecretModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>

            <h2 className="text-xl font-bold flex items-center justify-center gap-2">
              <MessageCircle className="text-purple-400" />
              Enviar Segredo 🤫
            </h2>
            <p className="text-xs text-gray-400 text-center">Envie mensagens ou fotos anônimas e agende quando seu parceiro irá recebê-la. Visualização única garantida!</p>

            <form onSubmit={(e) => { handleSendSecret(e); setShowSecretModal(false); }} className="flex flex-col gap-4 mt-2">
              <textarea
                value={secretText}
                onChange={(e) => setSecretText(e.target.value)}
                placeholder="Escreva algo especial, romântico ou picante aqui... ✍️"
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 text-sm h-32 resize-none"
              />

              {/* Upload de Foto */}
              <div className="flex flex-wrap items-center gap-3">
                <label className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-xs font-bold text-gray-300 cursor-pointer transition-all">
                  <ImageIcon size={14} className="text-purple-400" />
                  <span>Anexar Foto</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoChange}
                    className="hidden"
                    disabled={uploadingPhoto}
                  />
                </label>

                {uploadingPhoto && (
                  <span className="text-[10px] text-gray-400 animate-pulse">Enviando foto para o Supabase...</span>
                )}

                {photoPreview && (
                  <div className="relative w-12 h-12 rounded-lg border border-purple-500/50 overflow-hidden group">
                    <img src={photoPreview} alt="Preview" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => { setSecretPhoto(null); setPhotoPreview(null); }}
                      className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center text-red-400 transition-opacity"
                    >
                      <X size={14} />
                    </button>
                  </div>
                )}
              </div>

              {/* Agendamento */}
              <div className="flex flex-col gap-2 bg-black/25 p-3 rounded-xl border border-white/5">
                <div className="flex items-center gap-2 text-xs text-gray-300 font-bold">
                  <Calendar size={14} className="text-purple-400" />
                  <span>Programar data de envio?</span>
                </div>
                <input
                  type="datetime-local"
                  value={scheduledDate}
                  onChange={(e) => setScheduledDate(e.target.value)}
                  className="bg-[#121212] border border-white/10 rounded-lg px-3 py-2 text-white outline-none focus:border-purple-500 text-xs w-full"
                />
                <span className="text-[9px] text-gray-500">Deixe em branco para enviar na hora.</span>
              </div>

              <NeonButton
                type="submit"
                disabled={sendingSecret || uploadingPhoto || (!secretText.trim() && !photoPreview)}
                className="py-3 text-sm flex items-center justify-center gap-2"
                style={{ backgroundColor: "#a855f7" }}
              >
                <Send size={16} />
                {sendingSecret ? "Enviando..." : "Enviar Segredo de Visualização Única"}
              </NeonButton>
            </form>
          </GlassCard>
        </div>
      )}

      {/* MODAL MENSAGEM SECRETA (VISUALIZAÇÃO ÚNICA) */}
      {messageOpen && activeMessage && (
        <div className="fixed inset-0 bg-black/85 flex items-center justify-center p-4 z-50 backdrop-blur-md">
          <GlassCard className="w-full max-w-md p-6 relative flex flex-col gap-6 text-center border-purple-500/50" glowColor="purple">
            <h2 className="text-2xl font-black text-purple-400 flex items-center justify-center gap-2">
              <Sparkles size={24} className="animate-spin" />
              Segredo Revelado!
            </h2>
            <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">
              Atenção: Ao fechar este segredo, ele sumirá para sempre.
            </p>

            {activeMessage.mediaUrl && (
              <div className="w-full max-h-60 rounded-xl overflow-hidden border border-white/10 shadow-[0_0_15px_rgba(168,85,247,0.2)]">
                <img src={activeMessage.mediaUrl} alt="Segredo" className="w-full h-full object-contain" />
              </div>
            )}

            {activeMessage.text && (
              <div className="bg-black/40 p-5 rounded-2xl border border-white/5">
                <p className="text-white text-md font-bold leading-relaxed italic">
                  "{activeMessage.text}"
                </p>
              </div>
            )}

            <NeonButton 
              onClick={handleCloseMessage} 
              className="py-3 w-full"
              style={{ backgroundColor: "#a855f7" }}
            >
              Entendido / Fechar Segredo 🔒
            </NeonButton>
          </GlassCard>
        </div>
      )}

      {/* MODAL DISPARAR ALERTA */}
      {showAlertModal && (
        <div className="fixed inset-0 bg-black/75 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
          <GlassCard className="w-full max-w-sm p-6 relative flex flex-col gap-4 text-center border-red-500/30" glowColor="pink">
            <button
              onClick={() => setShowAlertModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>

            <h2 className="text-xl font-bold flex items-center justify-center gap-2">
              <AlertTriangle className="text-red-500 animate-bounce" />
              Disparar Alerta!
            </h2>
            <p className="text-xs text-gray-400">Escolha o tipo de alerta para chamar a atenção do seu amor agora no celular dele(a).</p>

            <div className="grid grid-cols-2 gap-3 mt-2">
              <button 
                onClick={() => handleTriggerAlert("grude")}
                className="p-3 bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/30 rounded-xl font-bold flex flex-col items-center gap-1 transition-all cursor-pointer"
              >
                <span className="text-2xl">🧸</span>
                <span className="text-xs">Grude</span>
              </button>
              <button 
                onClick={() => handleTriggerAlert("carinho")}
                className="p-3 bg-pink-500/10 hover:bg-pink-500/20 text-pink-400 border border-pink-500/30 rounded-xl font-bold flex flex-col items-center gap-1 transition-all cursor-pointer"
              >
                <span className="text-2xl">❤️</span>
                <span className="text-xs">Carinho</span>
              </button>
              <button 
                onClick={() => handleTriggerAlert("devil")}
                className="p-3 bg-purple-500/10 hover:bg-purple-500/20 text-purple-400 border border-purple-500/30 rounded-xl font-bold flex flex-col items-center gap-1 transition-all cursor-pointer"
              >
                <span className="text-2xl">😈</span>
                <span className="text-xs">Picante</span>
              </button>
              <button 
                onClick={() => handleTriggerAlert("massagem")}
                className="p-3 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 rounded-xl font-bold flex flex-col items-center gap-1 transition-all cursor-pointer"
              >
                <span className="text-2xl">💆</span>
                <span className="text-xs">Massagem</span>
              </button>
              <button 
                onClick={() => handleTriggerAlert("fome")}
                className="p-3 bg-orange-500/10 hover:bg-orange-500/20 text-orange-400 border border-orange-500/30 rounded-xl font-bold flex flex-col items-center gap-1 transition-all cursor-pointer"
              >
                <span className="text-2xl">🍕</span>
                <span className="text-xs">Fome</span>
              </button>
              <button 
                onClick={() => handleTriggerAlert("saudade")}
                className="p-3 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 border border-blue-500/30 rounded-xl font-bold flex flex-col items-center gap-1 transition-all cursor-pointer"
              >
                <span className="text-2xl">😭</span>
                <span className="text-xs">Saudade</span>
              </button>
            </div>
            
            <button 
              onClick={() => handleTriggerAlert("dr")}
              className="p-3 w-full bg-red-600/10 hover:bg-red-600/20 text-red-500 border border-red-600/30 rounded-xl font-bold flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <span className="text-xl">⚡</span>
              <span className="text-xs">Alerta de D.R. (Conversa séria)</span>
            </button>
          </GlassCard>
        </div>
      )}

      {/* MODAL DE PERFIL E CONQUISTAS */}
      <ProfileModal
        isOpen={showProfileModal}
        onClose={() => setShowProfileModal(false)}
        user={user}
        couple={couple}
        onLogout={logout}
      />
    </main>
  );
}
