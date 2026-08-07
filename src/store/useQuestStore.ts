import { create } from 'zustand';

interface QuestStore {
  level: number;
  xp: number;
  maxXp: number;
  loveCoins: number;
  streak: number;
  addXp: (amount: number) => void;
  addCoins: (amount: number) => void;
}

export const useQuestStore = create<QuestStore>((set) => ({
  level: 1,
  xp: 150,
  maxXp: 500, // XP necessário pro nível 2
  loveCoins: 50,
  streak: 12,
  
  addXp: (amount) => set((state) => {
    let newXp = state.xp + amount;
    let newLevel = state.level;
    let newMaxXp = state.maxXp;

    // Lógica simples de level up
    if (newXp >= state.maxXp) {
      newLevel += 1;
      newXp = newXp - state.maxXp;
      newMaxXp = Math.floor(state.maxXp * 1.5); // Escala de XP
    }

    return { xp: newXp, level: newLevel, maxXp: newMaxXp };
  }),
  
  addCoins: (amount) => set((state) => ({
    loveCoins: state.loveCoins + amount
  }))
}));
