"use server";

import { prisma } from "@/lib/prisma";

// Lógica de cálculo de XP máximo por nível (Duolingo-style)
function getMaxXpForLevel(level: number): number {
  return level * 500;
}

export async function completeDailyChallengeAction(
  coupleId: string,
  xpReward: number,
  coinReward: number,
  userId?: string
) {
  try {
    const couple = await prisma.couple.findUnique({
      where: { id: coupleId },
    });

    if (!couple) {
      return { success: false, error: "Casal não encontrado." };
    }

    let newXp = couple.jointXp + xpReward;
    let newLevel = couple.level;
    let maxXp = getMaxXpForLevel(newLevel);

    // Lógica de Level Up
    while (newXp >= maxXp) {
      newXp -= maxXp;
      newLevel += 1;
      maxXp = getMaxXpForLevel(newLevel);
    }

    // Se tiver userId, adiciona moedas para o usuário específico
    if (userId && coinReward !== 0) {
      const user = await prisma.user.findUnique({ where: { id: userId } });
      if (user) {
        await prisma.user.update({
          where: { id: userId },
          data: {
            loveCoins: user.loveCoins + coinReward,
          },
        });
      }
    } else if (coinReward !== 0) {
      // Caso contrário, adiciona para o casal (fallback)
      await prisma.couple.update({
        where: { id: coupleId },
        data: {
          loveCoins: couple.loveCoins + coinReward,
        },
      });
    }

    const updatedCouple = await prisma.couple.update({
      where: { id: coupleId },
      data: {
        jointXp: newXp,
        level: newLevel,
        lastActivity: new Date(),
      },
    });

    return { success: true, couple: updatedCouple };
  } catch (error: any) {
    console.error("Erro ao completar desafio:", error);
    return { success: false, error: error.message };
  }
}

export async function getPendingApprovalsAction(coupleId: string) {
  try {
    const pending = await prisma.userMission.findMany({
      where: {
        coupleId,
        status: "PENDING_APPROVAL",
      },
      include: {
        mission: true,
      },
    });

    return { success: true, pending };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function submitMissionForApprovalAction(
  coupleId: string,
  userId: string,
  missionId: string,
  title: string,
  xpReward: number,
  coinReward: number
) {
  try {
    // 1. Garante que a missão existe no banco de dados do Supabase
    await prisma.mission.upsert({
      where: { id: missionId },
      update: {},
      create: {
        id: missionId,
        title,
        description: "",
        xpReward,
        coinReward,
        category: "Geral",
        difficulty: "Médio",
        rarity: "COMMON",
      },
    });

    // 2. Verifica se já não existe uma pendente/completada para esta missão
    const existing = await prisma.userMission.findFirst({
      where: {
        coupleId,
        missionId,
        status: { in: ["PENDING_APPROVAL", "COMPLETED"] },
      },
    });

    if (existing) {
      return { success: false, error: "Essa missão já está pendente ou foi completada." };
    }

    const userMission = await prisma.userMission.create({
      data: {
        coupleId,
        missionId,
        status: "PENDING_APPROVAL",
        completedBy: userId,
      },
    });

    return { success: true, userMission };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function approveUserMissionAction(
  userMissionId: string,
  coupleId: string,
  xpReward: number,
  coinReward: number
) {
  try {
    // 1. Atualiza o status da missão
    const mission = await prisma.userMission.update({
      where: { id: userMissionId },
      data: {
        status: "COMPLETED",
        completedAt: new Date(),
      },
    });

    // 2. Adiciona o XP ao casal e Moedas ao usuário que completou a missão (completedBy)
    return await completeDailyChallengeAction(coupleId, xpReward, coinReward, mission.completedBy);
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function rejectUserMissionAction(userMissionId: string) {
  try {
    await prisma.userMission.delete({
      where: { id: userMissionId },
    });
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function redeemRewardAction(coupleId: string, rewardId: string, price: number, xpReward: number, userId: string) {
  try {
    const couple = await prisma.couple.findUnique({
      where: { id: coupleId },
    });

    if (!couple) {
      return { success: false, error: "Casal não encontrado." };
    }

    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
      return { success: false, error: "Usuário não encontrado." };
    }

    if (user.loveCoins < price) {
      return { success: false, error: "Saldo de Love Coins insuficiente." };
    }

    // 1. Marca como resgatado no banco de dados
    await prisma.reward.update({
      where: { id: rewardId },
      data: { isRedeemed: true },
    });

    // 2. Calcula novo XP e nível com a recompensa de XP do prêmio (Duolingo level up)
    let newXp = couple.jointXp + xpReward;
    let newLevel = couple.level;
    let maxXp = newLevel * 500;

    while (newXp >= maxXp) {
      newXp -= maxXp;
      newLevel += 1;
      maxXp = newLevel * 500;
    }

    // 3. Desconta as moedas do usuário e credita o XP/Nível ao casal
    await prisma.user.update({
      where: { id: userId },
      data: {
        loveCoins: user.loveCoins - price,
      },
    });

    const updatedCouple = await prisma.couple.update({
      where: { id: coupleId },
      data: {
        jointXp: newXp,
        level: newLevel,
        lastActivity: new Date(),
      },
    });

    return { success: true, couple: updatedCouple };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function unlockPositionAction(
  coupleId: string,
  xpReward: number,
  coinReward: number
) {
  try {
    return await completeDailyChallengeAction(coupleId, xpReward, coinReward);
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function createRewardAction(
  coupleId: string,
  title: string,
  description: string,
  price: number,
  rarity: string,
  xp: number
) {
  try {
    const reward = await prisma.reward.create({
      data: {
        coupleId,
        title,
        description,
        price,
        rarity,
        xp,
      },
    });
    return { success: true, reward };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function getRewardsAction(coupleId: string) {
  try {
    const rewards = await prisma.reward.findMany({
      where: {
        coupleId,
        isRedeemed: false,
      },
      orderBy: {
        createdAt: "desc",
      },
    });
    return { success: true, rewards };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function deleteRewardAction(rewardId: string) {
  try {
    await prisma.reward.delete({
      where: { id: rewardId },
    });
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function registerSpinAction(userId: string) {
  try {
    const updated = await prisma.user.update({
      where: { id: userId },
      data: {
        lastSpinDate: new Date(),
      },
    });
    return { success: true, user: updated };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function createWishAction(coupleId: string, userId: string, text: string) {
  try {
    const wish = await prisma.wish.create({
      data: {
        coupleId,
        userId,
        text,
      },
    });
    return { success: true, wish };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function getWishesAction(coupleId: string) {
  try {
    const wishes = await prisma.wish.findMany({
      where: {
        coupleId,
        isUsed: false,
      },
      orderBy: {
        createdAt: "desc",
      },
    });
    return { success: true, wishes };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function deleteWishAction(wishId: string) {
  try {
    await prisma.wish.delete({
      where: { id: wishId },
    });
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function markWishAsUsedAction(wishId: string) {
  try {
    const updated = await prisma.wish.update({
      where: { id: wishId },
      data: { isUsed: true },
    });
    return { success: true, wish: updated };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}


