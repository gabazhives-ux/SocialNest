"use server";

import { prisma } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { revalidatePath } from "next/cache";

export interface PurchaseResponse {
  success: boolean;
  error?: string;
  credentials?: string;
}

/**
 * Purchase a digital account using wallet balance
 */
export async function purchaseAccountAction(accountId: number): Promise<PurchaseResponse> {
  const user = await getSessionUser();
  if (!user) {
    return { success: false, error: "Session expired. Please log in again." };
  }

  const userId = user.id;

  try {
    // 1. Execute transactional validation and DB updates
    const purchaseResult = await prisma.$transaction(async (tx) => {
      // Fetch fresh account details inside transaction
      const account = await tx.digitalAccount.findUnique({
        where: { id: accountId },
      });

      if (!account) {
        throw new Error("Account not found in inventory.");
      }

      if (account.status !== "AVAILABLE") {
        throw new Error("This account has already been sold.");
      }

      // Fetch fresh user balance inside transaction
      const freshUser = await tx.user.findUnique({
        where: { id: userId },
        select: { walletBalance: true },
      });

      if (!freshUser || freshUser.walletBalance < account.price) {
        throw new Error("Insufficient wallet balance.");
      }

      // Deduct balance from user
      await tx.user.update({
        where: { id: userId },
        data: {
          walletBalance: {
            decrement: account.price,
          },
        },
      });

      // Update account status to SOLD and link to buyer
      const updatedAccount = await tx.digitalAccount.update({
        where: { id: accountId },
        data: {
          status: "SOLD",
          buyerId: userId,
        },
      });

      // Create transaction log
      await tx.walletTransaction.create({
        data: {
          userId,
          amount: -account.price,
          type: "ACCOUNT_PURCHASE",
          reference: account.id.toString(),
          description: `Purchased ${account.platform} Account (${account.accountType})`,
        },
      });

      return updatedAccount;
    });

    revalidatePath("/dashboard");
    revalidatePath("/dashboard/marketplace");

    return {
      success: true,
      credentials: purchaseResult.credentials || "No credentials uploaded yet.",
    };
  } catch (error: any) {
    console.error("Marketplace Purchase Server Action Error:", error);
    return {
      success: false,
      error: error.message || "An error occurred during purchase processing.",
    };
  }
}
