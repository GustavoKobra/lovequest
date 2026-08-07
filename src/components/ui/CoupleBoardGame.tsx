"use client";

import { useState, useEffect } from "react";
import { GlassCard } from "./GlassCard";
import { NeonButton } from "./NeonButton";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Dices, 
  Wine, 
  Flame, 
  Heart, 
  Sparkles, 
  Lock, 
  RotateCcw, 
  Trophy, 
  CheckCircle2, 
  X, 
  ArrowRight, 
  Crown, 
  User, 
  Zap, 
  Smile, 
  Music, 
  Shield,
  Eye,
  Gift,
  HelpCircle
} from "lucide-react";

interface CoupleBoardGameProps {
  user: any;
  couple: any;
  onClose?: () => void;
  onRefreshAuth?: () => Promise<void>;
}

export interface DualTile {
  id: number;
  title: string;
  type: "normal" | "ele_pede" | "ela_pede" | "bonus" | "back" | "shot" | "finish";
  description: string;
  category: "preparacao" | "carinhos" | "sensacoes" | "intimo" | "climax";
}

// CAMINHO ROSA (PARCEIRA 1 / ELA)
const PINK_TRACK: DualTile[] = [
  { id: 0, title: "Início 🏁", type: "normal", description: "Coloque uma música romântica no ambiente e acenda luzes suaves.", category: "preparacao" },
  { id: 1, title: "Blusa Devagar 👗", type: "normal", description: "Tire sua própria blusa devagar, olhando fixamente nos olhos dele.", category: "carinhos" },
  { id: 2, title: "Beijo nos Seios 💋", type: "normal", description: "Receba beijos suaves nos seios e pescoço.", category: "carinhos" },
  { id: 3, title: "Dedos da Mão 💋", type: "normal", description: "Chupe os dedos da mão dele, um por um, olhando nos olhos dele.", category: "sensacoes" },
  { id: 4, title: "Gelo no Corpo 🧊", type: "normal", description: "Passe um cubo de gelo pelo pescoço e tórax dele.", category: "sensacoes" },
  { id: 5, title: "Volte 2 Casas ⏪", type: "back", description: "Sua timidez te fez recuar: Volte 2 casas!", category: "preparacao" },
  { id: 6, title: "Atrás dos Joelhos 💋", type: "normal", description: "Beije atrás dos joelhos dele bem devagar.", category: "sensacoes" },
  { id: 7, title: "ELA PEDE 💖", type: "ela_pede", description: "Sua vez de mandar! Faça o pedido que você quiser para ele cumprir agora!", category: "sensacoes" },
  { id: 8, title: "Gelo pelo Corpo 🧊", type: "normal", description: "Passe um cubo de gelo deslizando por todo o corpo dele.", category: "sensacoes" },
  { id: 9, title: "BÔNUS 🎁 (Striptease)", type: "bonus", description: "Faça um mini strip-tease ficando apenas de lingerie/calcinha e sutiã!", category: "sensacoes" },
  { id: 10, title: "ELE PEDE 🔥", type: "ele_pede", description: "Ele está no comando! Cumpra exatamente o pedido que ele fizer agora!", category: "intimo" },
  { id: 11, title: "Lap Dance / Colo 🎶", type: "normal", description: "Sente no colo dele e dance sensualmente, impedindo-o de te tocar ainda!", category: "intimo" },
  { id: 12, title: "ELA PEDE 💖", type: "ela_pede", description: "Seu desejo é uma ordem! Exija qualquer carinho ou provocação dele!", category: "intimo" },
  { id: 13, title: "Venda nos Olhos 🙈", type: "normal", description: "Amarre uma venda nos olhos dele e faça carinhos sem que ele veja nada.", category: "intimo" },
  { id: 14, title: "ELE PEDE 🔥", type: "ele_pede", description: "Ele faz o pedido! Prepare-se para realizar a vontade dele!", category: "intimo" },
  { id: 15, title: "Massagem no Períneo 💆", type: "normal", description: "Massageie o períneo dele (ponto entre os testículos e o ânus) com óleo.", category: "climax" },
  { id: 16, title: "Nua sobre Ele 🔥", type: "normal", description: "Completamente nua, deite-se sobre ele pressionando seu corpo contra o dele.", category: "climax" },
  { id: 17, title: "CHEGADA / FIM 🎉", type: "finish", description: "Vocês chegaram ao destino final! A brincadeira acabou e a noite está apenas começando!", category: "climax" }
];

// CAMINHO VERDE / AZUL (PARCEIRO 2 / ELE)
const GREEN_TRACK: DualTile[] = [
  { id: 0, title: "Início 🏁", type: "normal", description: "Apague as luzes principais e acenda velas no ambiente.", category: "preparacao" },
  { id: 1, title: "Música do Casal 🎶", type: "normal", description: "Coloque a música que vocês dois mais gostam para criar o clima romântico.", category: "preparacao" },
  { id: 2, title: "Nuca Devagar 💋", type: "normal", description: "Vire-a de costas e beije a nuca dela bem devagar.", category: "carinhos" },
  { id: 3, title: "Beijo na Boca 💋", type: "normal", description: "Beije-a na boca, esfregando seu corpo suavemente contra o dela.", category: "carinhos" },
  { id: 4, title: "Apenas de Cueca 👗", type: "normal", description: "Tire sua própria roupa, ficando apenas de cueca/short.", category: "sensacoes" },
  { id: 5, title: "Beije o Rosto 💋", type: "normal", description: "Beije-a delicadamente no rosto todo, deixando a boca por último.", category: "carinhos" },
  { id: 6, title: "Seios nus 💋", type: "normal", description: "Esfregue os seus lábios no rosto e pescoço dela.", category: "sensacoes" },
  { id: 7, title: "ELE PEDE 🔥", type: "ele_pede", description: "Sua vez de mandar! Diga o que você quer que ela faça para você agora!", category: "sensacoes" },
  { id: 8, title: "Beije dos Pés à Cabeça 💋", type: "normal", description: "Beije-a dos pés à cabeça, subindo bem lentamente.", category: "sensacoes" },
  { id: 9, title: "Mordidinhas no Quadril 🌶️", type: "normal", description: "Dê mordidinhas de leve ao redor dos quadris dela e continue pela barriga.", category: "sensacoes" },
  { id: 10, title: "BÔNUS 🎁 (Massagem)", type: "bonus", description: "Hora daquela massagem afrodisíaca especial com óleo que ela sempre quis!", category: "intimo" },
  { id: 11, title: "Volte 2 Casas ⏪", type: "back", description: "Sua pressa te atrapalhou: Volte 2 casas!", category: "sensacoes" },
  { id: 12, title: "Só de Cueca 👗", type: "normal", description: "Deixe-o só de cueca e arranhe as costas dele bem de leve.", category: "intimo" },
  { id: 13, title: "ELA PEDE 💖", type: "ela_pede", description: "Ela comanda! Cumpra a ordem que ela te der neste momento!", category: "intimo" },
  { id: 14, title: "ELE PEDE 🔥", type: "ele_pede", description: "Seu momento! Escolha o desejo sensual que ela deve realizar para você!", category: "intimo" },
  { id: 15, title: "Óleo de Massagem 💆", type: "normal", description: "Masturbe a parceira utilizando óleo de massagem bem devagar.", category: "climax" },
  { id: 16, title: "Sexo Oral sem Pressa 🌶️", type: "normal", description: "Faça sexo oral nela sem nenhuma pressa, caprichando nos detalhes.", category: "climax" },
  { id: 17, title: "CHEGADA / FIM 🎉", type: "finish", description: "Chegaram ao clímax final! A brincadeira do tabuleiro terminou e o amor continua!", category: "climax" }
];

export function CoupleBoardGame({ user, couple, onClose, onRefreshAuth }: CoupleBoardGameProps) {
  // Itens de Preparação Checklist
  const [prepChecklist, setPrepChecklist] = useState({
    oil: false,
    blindfold: false,
    ice: false,
    music: false
  });
  const [prepDone, setPrepDone] = useState(false);

  // Posições dos peões
  const [pinkPos, setPinkPos] = useState<number>(0);   // Trilha Rosa (Ela / P1)
  const [greenPos, setGreenPos] = useState<number>(0); // Trilha Verde (Ele / P2)

  // Controle de turno (0: Rosa / P1, 1: Verde / P2)
  const [activePlayer, setActivePlayer] = useState<number>(0);

  // Dado State
  const [isRolling, setIsRolling] = useState(false);
  const [diceValue, setDiceValue] = useState<number | null>(null);

  // Modal de Ação da Casa Ativa
  const [activeTile, setActiveTile] = useState<{ tile: DualTile; track: "pink" | "green" } | null>(null);

  // Modal de "Ele Pede" / "Ela Pede" customizado
  const [customRequestInput, setCustomRequestInput] = useState("");

  // Vitória
  const [winner, setWinner] = useState<string | null>(null);

  // Carrega / Salva estado no localStorage
  useEffect(() => {
    if (!couple) return;
    const key = `seducao_board_state_${couple.id}`;
    const saved = localStorage.getItem(key);
    if (saved) {
      try {
        const data = JSON.parse(saved);
        setPinkPos(data.pinkPos || 0);
        setGreenPos(data.greenPos || 0);
        setActivePlayer(data.activePlayer || 0);
        if (data.prepDone) setPrepDone(true);
      } catch (err) {
        console.error(err);
      }
    }
  }, [couple]);

  const saveGameState = (pPos: number, gPos: number, nextPlayer: number, prep: boolean) => {
    if (!couple) return;
    const key = `seducao_board_state_${couple.id}`;
    localStorage.setItem(key, JSON.stringify({
      pinkPos: pPos,
      greenPos: gPos,
      activePlayer: nextPlayer,
      prepDone: prep
    }));
  };

  // Girar o Dado 3D
  const rollDice = () => {
    if (isRolling || activeTile || winner) return;

    setIsRolling(true);
    setDiceValue(null);

    let rolls = 0;
    const interval = setInterval(() => {
      setDiceValue(Math.floor(Math.random() * 6) + 1);
      rolls++;
      if (rolls >= 10) {
        clearInterval(interval);
        const finalValue = Math.floor(Math.random() * 6) + 1;
        setDiceValue(finalValue);
        setIsRolling(false);

        // Movimenta o peão correspondente
        movePlayer(finalValue);
      }
    }, 90);
  };

  const movePlayer = (steps: number) => {
    if (activePlayer === 0) {
      // Jogador Rosa
      let nextPos = pinkPos + steps;
      if (nextPos >= PINK_TRACK.length - 1) nextPos = PINK_TRACK.length - 1;
      setPinkPos(nextPos);
      saveGameState(nextPos, greenPos, activePlayer, prepDone);

      setTimeout(() => {
        const tile = PINK_TRACK[nextPos];
        setActiveTile({ tile, track: "pink" });
        if (nextPos >= PINK_TRACK.length - 1) setWinner("Caminho Rosa 💖");
      }, 400);
    } else {
      // Jogador Verde
      let nextPos = greenPos + steps;
      if (nextPos >= GREEN_TRACK.length - 1) nextPos = GREEN_TRACK.length - 1;
      setGreenPos(nextPos);
      saveGameState(pinkPos, nextPos, activePlayer, prepDone);

      setTimeout(() => {
        const tile = GREEN_TRACK[nextPos];
        setActiveTile({ tile, track: "green" });
        if (nextPos >= GREEN_TRACK.length - 1) setWinner("Caminho Verde 💚");
      }, 400);
    }
  };

  const handleCompleteAction = () => {
    if (!activeTile) return;

    let pPos = pinkPos;
    let gPos = greenPos;

    // Se for casa de voltar 2 casas
    if (activeTile.tile.type === "back") {
      if (activeTile.track === "pink") pPos = Math.max(pPos - 2, 0);
      else gPos = Math.max(gPos - 2, 0);
    }

    setPinkPos(pPos);
    setGreenPos(gPos);

    // Alterna o turno
    const nextPlayer = activePlayer === 0 ? 1 : 0;
    setActivePlayer(nextPlayer);

    saveGameState(pPos, gPos, nextPlayer, prepDone);
    setActiveTile(null);
    setCustomRequestInput("");
  };

  const handleResetGame = () => {
    if (confirm("Deseja reiniciar a partida do Jogo da Sedução do zero?")) {
      setPinkPos(0);
      setGreenPos(0);
      setActivePlayer(0);
      setWinner(null);
      setActiveTile(null);
      setPrepDone(false);
      saveGameState(0, 0, 0, false);
    }
  };

  return (
    <div className="flex flex-col gap-6 w-full max-w-5xl mx-auto pb-16">
      
      {/* CABEÇALHO PRINCIPAL DO JOGO DA SEDUÇÃO */}
      <GlassCard className="p-6 flex flex-col gap-5 text-center relative overflow-hidden border-pink-500/40 shadow-[0_0_30px_rgba(244,63,94,0.25)]" glowColor="pink">
        {onClose && (
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors cursor-pointer p-1 rounded-full bg-white/5 hover:bg-white/10 z-10"
          >
            <X size={20} />
          </button>
        )}

        <div className="flex flex-col items-center justify-center gap-1">
          <div className="flex items-center gap-2">
            <Heart className="text-pink-500 fill-pink-500 animate-pulse" size={28} />
            <h1 className="text-3xl font-black text-white tracking-wide">Jogo da Sedução</h1>
            <Heart className="text-pink-500 fill-pink-500 animate-pulse" size={28} />
          </div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-pink-300">
            Edição Especial do Casal • Trilha Dupla (Rosa & Verde)
          </span>
        </div>

        {/* PAINEL "VOCÊ VAI PRECISAR" (PREPARAÇÃO) */}
        {!prepDone ? (
          <div className="bg-gradient-to-r from-pink-500/10 via-purple-500/10 to-emerald-500/10 border border-white/10 p-4 rounded-2xl text-left flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase text-amber-300 flex items-center gap-1.5">
                <Sparkles size={16} /> Vocês vai precisar (Checklist de Preparação):
              </span>
              <span className="text-[10px] text-gray-400">Separe os itens para a partida!</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <label className="flex items-center gap-2 p-2 bg-black/40 rounded-xl border border-white/5 cursor-pointer hover:bg-white/5">
                <input 
                  type="checkbox" 
                  checked={prepChecklist.oil} 
                  onChange={(e) => setPrepChecklist({ ...prepChecklist, oil: e.target.checked })}
                  className="accent-pink-500 w-4 h-4" 
                />
                <span>💆 Óleo de Massagem</span>
              </label>

              <label className="flex items-center gap-2 p-2 bg-black/40 rounded-xl border border-white/5 cursor-pointer hover:bg-white/5">
                <input 
                  type="checkbox" 
                  checked={prepChecklist.blindfold} 
                  onChange={(e) => setPrepChecklist({ ...prepChecklist, blindfold: e.target.checked })}
                  className="accent-purple-500 w-4 h-4" 
                />
                <span>🙈 Venda para Olhos</span>
              </label>

              <label className="flex items-center gap-2 p-2 bg-black/40 rounded-xl border border-white/5 cursor-pointer hover:bg-white/5">
                <input 
                  type="checkbox" 
                  checked={prepChecklist.ice} 
                  onChange={(e) => setPrepChecklist({ ...prepChecklist, ice: e.target.checked })}
                  className="accent-cyan-500 w-4 h-4" 
                />
                <span>🧊 Cubos de Gelo</span>
              </label>

              <label className="flex items-center gap-2 p-2 bg-black/40 rounded-xl border border-white/5 cursor-pointer hover:bg-white/5">
                <input 
                  type="checkbox" 
                  checked={prepChecklist.music} 
                  onChange={(e) => setPrepChecklist({ ...prepChecklist, music: e.target.checked })}
                  className="accent-emerald-500 w-4 h-4" 
                />
                <span>🎶 Música Romântica</span>
              </label>
            </div>

            <button 
              onClick={() => setPrepDone(true)}
              className="mt-1 bg-gradient-to-r from-pink-500 to-emerald-500 text-white font-black text-xs py-2.5 rounded-xl shadow cursor-pointer hover:opacity-90 transition-opacity"
            >
              Tudo Pronto! Iniciar a Trilha da Sedução 🚀
            </button>
          </div>
        ) : (
          <div className="flex items-center justify-between bg-black/40 px-4 py-2 rounded-xl border border-white/10 text-xs">
            <span className="text-emerald-300 font-bold flex items-center gap-1.5">
              <CheckCircle2 size={16} /> Itens de Preparação Prontos na Mesa!
            </span>
            <button 
              onClick={() => setPrepDone(false)}
              className="text-[10px] text-gray-400 hover:text-white underline cursor-pointer"
            >
              Ver Checklist
            </button>
          </div>
        )}

        {/* DADO DIGITAL 3D & PAINEL DE TURNOS DOS TRILHOS */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-black/50 p-4 rounded-2xl border border-white/10 mt-1">
          {/* Jogador Rosa (Ela / Caminho 1) */}
          <div 
            onClick={() => setActivePlayer(0)}
            className={`flex-1 flex items-center gap-3 p-3 rounded-2xl border transition-all cursor-pointer ${
              activePlayer === 0 
                ? "bg-pink-500/20 border-pink-400 shadow-[0_0_20px_rgba(244,63,94,0.35)] scale-[1.02]" 
                : "bg-white/5 border-white/5 opacity-60 hover:opacity-100"
            }`}
          >
            <div className="w-10 h-10 rounded-xl bg-pink-500 text-white font-black flex items-center justify-center text-lg shadow">
              💖
            </div>
            <div className="text-left">
              <span className="text-[10px] uppercase font-black text-pink-300">Caminho Rosa (Ela)</span>
              <p className="text-sm font-black text-white">Casa #{pinkPos} / {PINK_TRACK.length - 1}</p>
            </div>
          </div>

          {/* DADO DIGITAL 3D */}
          <div className="flex flex-col items-center gap-2 shrink-0">
            <button
              onClick={rollDice}
              disabled={isRolling || Boolean(activeTile) || Boolean(winner)}
              className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-pink-500 via-purple-600 to-emerald-500 text-white font-black text-2xl flex items-center justify-center border-2 border-white/20 shadow-[0_0_25px_rgba(244,63,94,0.4)] hover:scale-105 active:scale-95 transition-all cursor-pointer disabled:opacity-50"
            >
              {isRolling ? (
                <div className="animate-spin text-xl">🎲</div>
              ) : diceValue ? (
                <span className="text-3xl animate-bounce">{diceValue}</span>
              ) : (
                <Dices size={32} />
              )}
            </button>
            <span className="text-[11px] font-black text-amber-300">
              {isRolling ? "Sorteando..." : `Vez do: ${activePlayer === 0 ? "Caminho Rosa 💖" : "Caminho Verde 💚"}`}
            </span>
          </div>

          {/* Jogador Verde (Ele / Caminho 2) */}
          <div 
            onClick={() => setActivePlayer(1)}
            className={`flex-1 flex items-center gap-3 p-3 rounded-2xl border transition-all cursor-pointer ${
              activePlayer === 1 
                ? "bg-emerald-500/20 border-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.35)] scale-[1.02]" 
                : "bg-white/5 border-white/5 opacity-60 hover:opacity-100"
            }`}
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white font-black flex items-center justify-center text-lg shadow">
              💚
            </div>
            <div className="text-left">
              <span className="text-[10px] uppercase font-black text-emerald-300">Caminho Verde (Ele)</span>
              <p className="text-sm font-black text-white">Casa #{greenPos} / {GREEN_TRACK.length - 1}</p>
            </div>
          </div>
        </div>

        <button 
          onClick={handleResetGame}
          className="text-[10px] text-gray-500 hover:text-red-400 transition-colors self-center flex items-center gap-1 cursor-pointer mt-1"
        >
          <RotateCcw size={12} />
          <span>Reiniciar Jogo da Sedução</span>
        </button>
      </GlassCard>

      {/* O TABULEIRO COM 2 TRILHAS PARALELAS (CAMINHO ROSA & CAMINHO VERDE) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* TRILHA ROSA (ELA) */}
        <GlassCard className="p-5 flex flex-col gap-4 border-pink-500/30 bg-black/60" glowColor="pink">
          <div className="flex items-center justify-between border-b border-pink-500/20 pb-3">
            <span className="text-xs font-black uppercase tracking-wider text-pink-400 flex items-center gap-2">
              <Heart size={16} className="fill-pink-400 text-pink-400" />
              Caminho Rosa (Ela / Parceira 1)
            </span>
            <span className="text-[10px] font-bold text-gray-400">18 Casas</span>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-3 gap-2.5">
            {PINK_TRACK.map((tile) => {
              const isHere = pinkPos === tile.id;
              const isElePede = tile.type === "ele_pede";
              const isElaPede = tile.type === "ela_pede";
              const isBonus = tile.type === "bonus";

              return (
                <div
                  key={tile.id}
                  onClick={() => setActiveTile({ tile, track: "pink" })}
                  className={`p-2 rounded-xl border flex flex-col items-center justify-between text-center min-h-[95px] relative transition-all duration-300 cursor-pointer ${
                    isHere 
                      ? "bg-pink-500/30 border-pink-400 shadow-[0_0_20px_rgba(244,63,94,0.5)] scale-[1.04] z-10" 
                      : isElePede 
                      ? "bg-red-500/20 border-red-500/40 text-red-300"
                      : isElaPede 
                      ? "bg-pink-500/20 border-pink-400 text-pink-300"
                      : isBonus 
                      ? "bg-amber-500/20 border-amber-400 text-amber-300"
                      : "bg-white/5 border-white/5 hover:bg-white/10"
                  }`}
                >
                  <span className="text-[9px] font-black text-gray-400 absolute top-1 left-1.5">
                    #{tile.id}
                  </span>

                  <div className="mt-2 text-lg">
                    {tile.type === "ele_pede" ? "🔥" : tile.type === "ela_pede" ? "💖" : tile.type === "bonus" ? "🎁" : tile.type === "finish" ? "🏆" : "🌸"}
                  </div>

                  <span className="text-[10px] font-extrabold leading-tight text-white mt-1 line-clamp-2">
                    {tile.title}
                  </span>

                  {isHere && (
                    <span className="w-5 h-5 rounded-full bg-pink-500 text-[10px] font-bold text-white flex items-center justify-center shadow-lg animate-bounce mt-1">
                      💖
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </GlassCard>

        {/* TRILHA VERDE / AZUL (ELE) */}
        <GlassCard className="p-5 flex flex-col gap-4 border-emerald-500/30 bg-black/60" glowColor="purple">
          <div className="flex items-center justify-between border-b border-emerald-500/20 pb-3">
            <span className="text-xs font-black uppercase tracking-wider text-emerald-400 flex items-center gap-2">
              <Zap size={16} className="text-emerald-400 fill-emerald-400" />
              Caminho Verde (Ele / Parceiro 2)
            </span>
            <span className="text-[10px] font-bold text-gray-400">18 Casas</span>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-3 gap-2.5">
            {GREEN_TRACK.map((tile) => {
              const isHere = greenPos === tile.id;
              const isElePede = tile.type === "ele_pede";
              const isElaPede = tile.type === "ela_pede";
              const isBonus = tile.type === "bonus";

              return (
                <div
                  key={tile.id}
                  onClick={() => setActiveTile({ tile, track: "green" })}
                  className={`p-2 rounded-xl border flex flex-col items-center justify-between text-center min-h-[95px] relative transition-all duration-300 cursor-pointer ${
                    isHere 
                      ? "bg-emerald-500/30 border-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.5)] scale-[1.04] z-10" 
                      : isElePede 
                      ? "bg-red-500/20 border-red-500/40 text-red-300"
                      : isElaPede 
                      ? "bg-pink-500/20 border-pink-400 text-pink-300"
                      : isBonus 
                      ? "bg-amber-500/20 border-amber-400 text-amber-300"
                      : "bg-white/5 border-white/5 hover:bg-white/10"
                  }`}
                >
                  <span className="text-[9px] font-black text-gray-400 absolute top-1 left-1.5">
                    #{tile.id}
                  </span>

                  <div className="mt-2 text-lg">
                    {tile.type === "ele_pede" ? "🔥" : tile.type === "ela_pede" ? "💖" : tile.type === "bonus" ? "🎁" : tile.type === "finish" ? "🏆" : "🌿"}
                  </div>

                  <span className="text-[10px] font-extrabold leading-tight text-white mt-1 line-clamp-2">
                    {tile.title}
                  </span>

                  {isHere && (
                    <span className="w-5 h-5 rounded-full bg-emerald-500 text-[10px] font-bold text-white flex items-center justify-center shadow-lg animate-bounce mt-1">
                      💚
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </GlassCard>

      </div>

      {/* POPUP DE AÇÃO DA CASA ("ELE PEDE" / "ELA PEDE" / BÔNUS / TAREFAS) */}
      <AnimatePresence>
        {activeTile && (
          <div className="fixed inset-0 bg-black/85 flex items-center justify-center p-4 z-50 backdrop-blur-md">
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="w-full max-w-md"
            >
              <GlassCard 
                className={`w-full p-6 flex flex-col gap-5 text-center relative border shadow-[0_0_50px_rgba(244,63,94,0.4)] ${
                  activeTile.track === "pink" ? "border-pink-500/50" : "border-emerald-500/50"
                }`}
                glowColor={activeTile.track === "pink" ? "pink" : "purple"}
              >
                
                <div className="w-16 h-16 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center mx-auto text-3xl shadow">
                  {activeTile.tile.type === "ele_pede" ? "🔥" : activeTile.tile.type === "ela_pede" ? "💖" : activeTile.tile.type === "bonus" ? "🎁" : "💋"}
                </div>

                <div>
                  <span className={`text-[10px] uppercase font-black px-3 py-1 rounded-full border ${
                    activeTile.track === "pink" ? "bg-pink-500/20 text-pink-300 border-pink-500/40" : "bg-emerald-500/20 text-emerald-300 border-emerald-500/40"
                  }`}>
                    {activeTile.track === "pink" ? "Caminho Rosa • Casa #" : "Caminho Verde • Casa #"}{activeTile.tile.id}
                  </span>
                  <h3 className="text-2xl font-black text-white mt-2 leading-tight">{activeTile.tile.title}</h3>
                </div>

                {/* CAMPO ESPECIAL SE FOR "ELE PEDE" OU "ELA PEDE" */}
                {activeTile.tile.type === "ele_pede" || activeTile.tile.type === "ela_pede" ? (
                  <div className="flex flex-col gap-3 bg-black/60 p-4 rounded-2xl border border-white/10 text-left">
                    <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                      <Flame size={16} /> Diga o seu pedido para o parceiro cumprir:
                    </span>
                    <input 
                      type="text" 
                      value={customRequestInput}
                      onChange={(e) => setCustomRequestInput(e.target.value)}
                      placeholder="Ex: Quero um beijo no pescoço de 30s..." 
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-pink-500"
                    />
                    <p className="text-[10px] text-gray-400 italic">
                      {activeTile.tile.description}
                    </p>
                  </div>
                ) : (
                  <div className="bg-black/60 p-4 rounded-2xl border border-white/10 text-sm font-extrabold text-pink-100 leading-relaxed shadow-inner">
                    "{activeTile.tile.description}"
                  </div>
                )}

                <div className="flex gap-3">
                  <NeonButton onClick={handleCompleteAction} className="flex-1 py-3 text-sm">
                    Cumpri o Desafio! ✔️ (Próximo Turno)
                  </NeonButton>
                </div>
              </GlassCard>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL DE VITÓRIA / LINHA DE CHEGADA */}
      <AnimatePresence>
        {winner && (
          <div className="fixed inset-0 bg-black/90 flex items-center justify-center p-4 z-50 backdrop-blur-lg">
            <GlassCard className="w-full max-w-md p-8 flex flex-col gap-6 text-center relative border border-amber-400/50 shadow-[0_0_60px_rgba(245,158,11,0.4)]" glowColor="amber">
              <Trophy size={64} className="text-amber-400 animate-bounce mx-auto" />
              <div>
                <h2 className="text-3xl font-black text-white">FIM DO TABULEIRO! 🎉</h2>
                <p className="text-sm font-bold text-amber-300 mt-2">Vencedor: {winner}</p>
                <p className="text-xs text-gray-300 mt-2 leading-relaxed">
                  Vocês completaram o <strong>Jogo da Sedução</strong>! Como diz a regra original do tabuleiro: <em>"A brincadeira no tabuleiro acabou, mas a noite está apenas começando..."</em> 🔥
                </p>
              </div>

              <NeonButton onClick={() => setWinner(null)} className="py-3 text-sm">
                Aproveitar o Resto da Noite! 🔥
              </NeonButton>
            </GlassCard>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
