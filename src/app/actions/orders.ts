"use server";

import { prisma } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { SizzleApi } from "@/lib/sizzle";
import { revalidatePath } from "next/cache";

export interface OrderResponse {
  success: boolean;
  error?: string;
  orderId?: number;
}

/**
 * Place a new SMM Order
 */
export async function placeSmmOrderAction(
  prevState: any,
  formData: FormData
): Promise<OrderResponse> {
  const user = await getSessionUser();
  if (!user) {
    return { success: false, error: "Authentication session expired. Please log in again." };
  }

  const userId = user.id;
  const sizzleServiceId = formData.get("sizzleServiceId") as string;
  const link = formData.get("link") as string;
  const quantityStr = formData.get("quantity") as string;

  if (!sizzleServiceId || !link || !quantityStr) {
    return { success: false, error: "All fields are required. Please fill in the service, link, and quantity." };
  }

  const quantity = parseInt(quantityStr);
  if (isNaN(quantity) || quantity <= 0) {
    return { success: false, error: "Please enter a valid positive quantity." };
  }

  try {
    // 1. Fetch SMM service details from database
    const service = await prisma.smmService.findUnique({
      where: { sizzleServiceId },
    });

    if (!service || service.status !== "ACTIVE") {
      return { success: false, error: "Selected service is currently unavailable." };
    }

    // 2. Validate quantity limits
    if (quantity < service.minQuantity || quantity > service.maxQuantity) {
      return {
        success: false,
        error: `Quantity must be between ${service.minQuantity.toLocaleString()} and ${service.maxQuantity.toLocaleString()} for this service.`,
      };
    }

    // 3. Calculate total cost (sellingPrice is rate per 1,000)
    const amount = parseFloat(((service.sellingPrice * quantity) / 1000).toFixed(2));

    // 4. Verify wallet balance
    const freshUser = await prisma.user.findUnique({ where: { id: userId } });
    if (!freshUser || freshUser.walletBalance < amount) {
      return {
        success: false,
        error: `Insufficient wallet balance. Total cost is ₦${amount.toLocaleString()}. Please fund your wallet.`,
      };
    }

    // 5. Submit order to Sizzle SMM API
    const apiRes = await SizzleApi.placeOrder(service.sizzleServiceId, quantity, link);

    if (apiRes.error) {
      return {
        success: false,
        error: `API Provider Error: ${apiRes.error}. Your wallet was not debited.`,
      };
    }

    const providerOrderId = apiRes.order;
    if (!providerOrderId) {
      return {
        success: false,
        error: "Failed to fetch order ID from Sizzle API. Order aborted. Your wallet was not debited.",
      };
    }

    // 6. Execute atomic database transaction (Deduct funds, save SMM order, log wallet transaction)
    const result = await prisma.$transaction(async (tx) => {
      // Double check wallet balance inside transaction to prevent race conditions
      const u = await tx.user.findUnique({
        where: { id: userId },
        select: { walletBalance: true },
      });

      if (!u || u.walletBalance < amount) {
        throw new Error("Insufficient balance");
      }

      // Deduct balance
      const updatedUser = await tx.user.update({
        where: { id: userId },
        data: {
          walletBalance: {
            decrement: amount,
          },
        },
      });

      // Save order
      const newOrder = await tx.smmOrder.create({
        data: {
          userId,
          serviceId: service.id,
          providerOrderId: providerOrderId.toString(),
          link,
          quantity,
          amount,
          status: "PROCESSING", // Sizzle API places order successfully, so it's processing
        },
      });

      // Log wallet transaction (debit)
      await tx.walletTransaction.create({
        data: {
          userId,
          amount: -amount,
          type: "SMM_ORDER",
          reference: newOrder.id.toString(),
          description: `Ordered SMM Service #${service.sizzleServiceId} (${quantity.toLocaleString()} x ${service.name})`,
        },
      });

      return newOrder;
    });

    revalidatePath("/dashboard");
    revalidatePath("/dashboard/orders");
    
    return { success: true, orderId: result.id };
  } catch (error: any) {
    console.error("Order Submission Server Action Error:", error);
    if (error.message === "Insufficient balance") {
      return { success: false, error: "Insufficient wallet balance. Please fund your wallet." };
    }
    return {
      success: false,
      error: "An error occurred while saving the order. Please contact support if your wallet was debited.",
    };
  }
}

/**
 * Request SMM Order Refill
 */
export async function requestRefillAction(orderId: number): Promise<OrderResponse> {
  const user = await getSessionUser();
  if (!user) {
    return { success: false, error: "Session expired." };
  }

  try {
    const order = await prisma.smmOrder.findUnique({
      where: { id: orderId, userId: user.id },
      include: { service: true },
    });

    if (!order || !order.providerOrderId) {
      return { success: false, error: "Order details not found." };
    }

    // Call Sizzle API
    const res = await SizzleApi.requestRefill(order.providerOrderId);

    if (res.error) {
      return { success: false, error: `Refill Rejected: ${res.error}` };
    }

    revalidatePath("/dashboard/orders");
    return { success: true };
  } catch (error) {
    console.error("Refill Action Error:", error);
    return { success: false, error: "Server error occurred during refill dispatch." };
  }
}
