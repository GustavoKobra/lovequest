"use server";

import { prisma } from "@/lib/prisma";

export async function getOrCreateUser(email: string, name: string) {
  try {
    let user = await prisma.user.findUnique({
      where: { email },
      include: { couple: true }
    });

    if (!user) {
      let coupleId = null;

      // Vinculação automática para simplificar o jogo a dois
      if (email === "livia@lovequest.com" || email === "gustavo@lovequest.com") {
        const partnerEmail = email === "livia@lovequest.com" ? "gustavo@lovequest.com" : "livia@lovequest.com";
        const partner = await prisma.user.findUnique({
          where: { email: partnerEmail },
        });

        if (partner && partner.coupleId) {
          coupleId = partner.coupleId;
        } else {
          const newCouple = await prisma.couple.create({ data: {} });
          coupleId = newCouple.id;
        }
      }

      user = await prisma.user.create({
        data: {
          email,
          name,
          coupleId,
        },
        include: { couple: true }
      });
    }

    return { success: true, user };
  } catch (error: any) {
    console.error("Erro no getOrCreateUser:", error);
    return { success: false, error: error.message };
  }
}

export async function createCouple(userId: string) {
  try {
    const couple = await prisma.couple.create({
      data: {
        users: {
          connect: { id: userId }
        }
      }
    });

    return { success: true, coupleId: couple.id };
  } catch (error: any) {
    console.error("Erro no createCouple:", error);
    return { success: false, error: error.message };
  }
}

export async function joinCouple(userId: string, coupleId: string) {
  try {
    const coupleExists = await prisma.couple.findUnique({
      where: { id: coupleId }
    });

    if (!coupleExists) {
      return { success: false, error: "Código do casal inválido ou inexistente." };
    }

    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: { coupleId },
    });

    return { success: true, user: updatedUser };
  } catch (error: any) {
    console.error("Erro no joinCouple:", error);
    return { success: false, error: error.message };
  }
}

export async function getCoupleData(coupleId: string) {
  try {
    const couple = await prisma.couple.findUnique({
      where: { id: coupleId },
      include: {
        users: true,
      }
    });

    return { success: true, couple };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}
