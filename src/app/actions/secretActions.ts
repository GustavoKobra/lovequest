"use server";

import { prisma } from "@/lib/prisma";
import { completeDailyChallengeAction } from "@/app/actions/questActions";

// ==========================================
// MENSAGENS SECRETAS (VISUALIZAÇÃO ÚNICA)
// ==========================================

export async function sendSecretMessageAction(
  coupleId: string,
  senderId: string,
  text: string,
  mediaUrl: string | null,
  scheduledForStr: string | null
) {
  try {
    const scheduledFor = scheduledForStr ? new Date(scheduledForStr) : null;

    const message = await prisma.secretMessage.create({
      data: {
        coupleId,
        senderId,
        text,
        mediaUrl,
        scheduledFor,
      },
    });

    return { success: true, message };
  } catch (error: any) {
    console.error("Erro ao enviar mensagem secreta:", error);
    return { success: false, error: error.message };
  }
}

export async function getPendingSecretMessagesAction(
  coupleId: string,
  currentUserId: string
) {
  try {
    const now = new Date();
    
    // Busca mensagens do casal que não foram enviadas pelo usuário atual,
    // que não foram visualizadas ainda e cujo agendamento já passou (ou não tem agendamento)
    const messages = await prisma.secretMessage.findMany({
      where: {
        coupleId,
        senderId: { not: currentUserId },
        isViewed: false,
        OR: [
          { scheduledFor: null },
          { scheduledFor: { lte: now } }
        ]
      },
      orderBy: {
        createdAt: "desc"
      }
    });

    return { success: true, messages };
  } catch (error: any) {
    console.error("Erro ao buscar mensagens secretas:", error);
    return { success: false, error: error.message };
  }
}

export async function deleteSecretMessageAction(messageId: string) {
  try {
    await prisma.secretMessage.delete({
      where: { id: messageId },
    });
    return { success: true };
  } catch (error: any) {
    console.error("Erro ao deletar mensagem secreta:", error);
    return { success: false, error: error.message };
  }
}

// ==========================================
// ALERTAS DO CASAL
// ==========================================

export async function triggerAlertAction(
  coupleId: string,
  senderId: string,
  type: string
) {
  try {
    // 1. Resolve alertas anteriores do mesmo tipo para evitar acúmulo
    await prisma.coupleAlert.updateMany({
      where: {
        coupleId,
        senderId,
        type,
        isResolved: false
      },
      data: {
        isResolved: true
      }
    });

    // 2. Cria o novo alerta
    const alertObj = await prisma.coupleAlert.create({
      data: {
        coupleId,
        senderId,
        type,
      },
    });

    return { success: true, alert: alertObj };
  } catch (error: any) {
    console.error("Erro ao disparar alerta:", error);
    return { success: false, error: error.message };
  }
}

export async function getPendingAlertsAction(
  coupleId: string,
  currentUserId: string
) {
  try {
    const alerts = await prisma.coupleAlert.findMany({
      where: {
        coupleId,
        senderId: { not: currentUserId },
        isResolved: false,
      },
      orderBy: {
        createdAt: "desc"
      }
    });

    return { success: true, alerts };
  } catch (error: any) {
    console.error("Erro ao buscar alertas pendentes:", error);
    return { success: false, error: error.message };
  }
}

export async function resolveAlertAction(alertId: string, coupleId: string) {
  try {
    // 1. Marca como resolvido
    await prisma.coupleAlert.update({
      where: { id: alertId },
      data: { isResolved: true }
    });

    // 2. Bonifica o casal com +10 XP pelo carinho/atenção dada!
    await completeDailyChallengeAction(coupleId, 10, 0);

    return { success: true };
  } catch (error: any) {
    console.error("Erro ao resolver alerta:", error);
    return { success: false, error: error.message };
  }
}
