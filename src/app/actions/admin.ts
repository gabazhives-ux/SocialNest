"use server";

import { prisma } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { SizzleApi } from "@/lib/sizzle";
import { revalidatePath } from "next/cache";

/**
 * Authorization Guard helper
 */
async function verifyAdminOrThrow() {
  const user = await getSessionUser();
  if (!user || user.role !== "ADMIN") {
    throw new Error("Unauthorized access. Admin role required.");
  }
  return user;
}

export interface AdminActionResponse {
  success: boolean;
  error?: string;
  count?: number;
}

/**
 * 1. Sync SMM Services from Sizzle Social API
 */
export async function syncServicesAction(): Promise<AdminActionResponse> {
  try {
    await verifyAdminOrThrow();

    // Fetch live services from Sizzle API
    const apiServices = await SizzleApi.getServices();
    if (!apiServices || !Array.isArray(apiServices)) {
      return { success: false, error: "Failed to download services list from Sizzle API." };
    }

    let upsertCount = 0;

    // Loop and upsert into database
    for (const service of apiServices) {
      const sizzleServiceId = service.service.toString();
      const name = service.name;
      const category = service.category;
      const minQuantity = parseInt(service.min) || 10;
      const maxQuantity = parseInt(service.max) || 10000;
      const providerPrice = parseFloat(service.rate) || 0.0;
      const description = service.name; // Use name as default desc if not supplied

      // Upsert: If service exists, update details (preserving manual selling price modifications).
      // If new, calculate default 50% profit markup: costPrice * 1.5
      const existing = await prisma.smmService.findUnique({
        where: { sizzleServiceId },
      });

      if (existing) {
        await prisma.smmService.update({
          where: { sizzleServiceId },
          data: {
            name,
            category,
            minQuantity,
            maxQuantity,
            providerPrice,
            // Keep status active/inactive as it was
          },
        });
      } else {
        const defaultSellingPrice = parseFloat((providerPrice * 1.5).toFixed(2));
        await prisma.smmService.create({
          data: {
            sizzleServiceId,
            name,
            category,
            description,
            minQuantity,
            maxQuantity,
            providerPrice,
            sellingPrice: defaultSellingPrice,
            status: "ACTIVE",
          },
        });
      }
      upsertCount++;
    }

    revalidatePath("/admin/services");
    revalidatePath("/services");
    return { success: true, count: upsertCount };
  } catch (error: any) {
    console.error("Sync Services Server Action Error:", error);
    return { success: false, error: error.message || "Failed to sync SMM services." };
  }
}

/**
 * 2. Update service selling price (custom rate markup)
 */
export async function updateServicePriceAction(
  serviceId: number,
  sellingPrice: number
): Promise<AdminActionResponse> {
  try {
    await verifyAdminOrThrow();

    if (isNaN(sellingPrice) || sellingPrice < 0) {
      return { success: false, error: "Please input a valid selling price rate." };
    }

    await prisma.smmService.update({
      where: { id: serviceId },
      data: { sellingPrice },
    });

    revalidatePath("/admin/services");
    revalidatePath("/services");
    return { success: true };
  } catch (error: any) {
    console.error("Update Price Action Error:", error);
    return { success: false, error: error.message };
  }
}

/**
 * 3. Toggle Service Status (Active / Inactive)
 */
export async function toggleServiceStatusAction(
  serviceId: number,
  status: "ACTIVE" | "INACTIVE"
): Promise<AdminActionResponse> {
  try {
    await verifyAdminOrThrow();

    await prisma.smmService.update({
      where: { id: serviceId },
      data: { status },
    });

    revalidatePath("/admin/services");
    revalidatePath("/services");
    return { success: true };
  } catch (error: any) {
    console.error("Toggle Status Action Error:", error);
    return { success: false, error: error.message };
  }
}

/**
 * 4. Approve Manual Wallet Deposit Screenshot
 */
export async function approveDepositAction(depositId: number): Promise<AdminActionResponse> {
  try {
    await verifyAdminOrThrow();

    // Fetch pending deposit request details
    const deposit = await prisma.deposit.findUnique({
      where: { id: depositId },
      include: { user: true },
    });

    if (!deposit) {
      return { success: false, error: "Deposit request not found." };
    }

    if (deposit.status !== "PENDING") {
      return { success: false, error: "This deposit request has already been processed." };
    }

    // Execute atomic wallet balance addition and deposit resolution
    await prisma.$transaction(async (tx) => {
      // 1. Resolve deposit status
      await tx.deposit.update({
        where: { id: depositId },
        data: { status: "APPROVED" },
      });

      // 2. Add funds to client's wallet
      await tx.user.update({
        where: { id: deposit.userId },
        data: {
          walletBalance: {
            increment: deposit.amount,
          },
        },
      });

      // 3. Log credit transaction in ledger
      await tx.walletTransaction.create({
        data: {
          userId: deposit.userId,
          amount: deposit.amount,
          type: "DEPOSIT",
          reference: deposit.id.toString(),
          description: `Manual Wallet Deposit Approved (ID: ${deposit.transactionId})`,
        },
      });
    });

    revalidatePath("/admin/deposits");
    revalidatePath("/admin");
    revalidatePath("/dashboard/wallet");
    revalidatePath("/dashboard");
    return { success: true };
  } catch (error: any) {
    console.error("Approve Deposit Error:", error);
    return { success: false, error: error.message || "Failed to approve deposit." };
  }
}

/**
 * 5. Reject Manual Wallet Deposit
 */
export async function rejectDepositAction(depositId: number): Promise<AdminActionResponse> {
  try {
    await verifyAdminOrThrow();

    const deposit = await prisma.deposit.findUnique({
      where: { id: depositId },
    });

    if (!deposit) {
      return { success: false, error: "Deposit request not found." };
    }

    if (deposit.status !== "PENDING") {
      return { success: false, error: "This deposit request has already been processed." };
    }

    // Mark as REJECTED
    await prisma.deposit.update({
      where: { id: depositId },
      data: { status: "REJECTED" },
    });

    revalidatePath("/admin/deposits");
    revalidatePath("/dashboard/wallet");
    return { success: true };
  } catch (error: any) {
    console.error("Reject Deposit Error:", error);
    return { success: false, error: error.message };
  }
}

/**
 * 6. Block/Suspend User Account
 */
export async function blockUserAction(userId: number): Promise<AdminActionResponse> {
  try {
    await verifyAdminOrThrow();

    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) return { success: false, error: "User not found." };

    if (user.role === "ADMIN") {
      return { success: false, error: "Administrators cannot be blocked." };
    }

    await prisma.user.update({
      where: { id: userId },
      data: { status: "BLOCKED" },
    });

    revalidatePath("/admin/users");
    return { success: true };
  } catch (error: any) {
    console.error("Block User Error:", error);
    return { success: false, error: error.message };
  }
}

/**
 * 7. Unblock User Account
 */
export async function unblockUserAction(userId: number): Promise<AdminActionResponse> {
  try {
    await verifyAdminOrThrow();

    await prisma.user.update({
      where: { id: userId },
      data: { status: "ACTIVE" },
    });

    revalidatePath("/admin/users");
    return { success: true };
  } catch (error: any) {
    console.error("Unblock User Error:", error);
    return { success: false, error: error.message };
  }
}

/**
 * 8. Create Digital Account Inventory Item
 */
export async function createDigitalAccountAction(
  prevState: any,
  formData: FormData
): Promise<AdminActionResponse> {
  try {
    await verifyAdminOrThrow();

    const platform = formData.get("platform") as string;
    const accountType = formData.get("accountType") as string;
    const priceStr = formData.get("price") as string;
    const description = formData.get("description") as string;
    const credentials = formData.get("credentials") as string;

    if (!platform || !accountType || !priceStr || !credentials) {
      return { success: false, error: "Platform, Type, Price, and Credentials are required." };
    }

    const price = parseFloat(priceStr);
    if (isNaN(price) || price < 0) {
      return { success: false, error: "Please input a valid price." };
    }

    await prisma.digitalAccount.create({
      data: {
        platform,
        accountType,
        price,
        description: description || null,
        credentials,
        status: "AVAILABLE",
      },
    });

    revalidatePath("/admin/marketplace");
    revalidatePath("/marketplace");
    revalidatePath("/dashboard/marketplace");
    return { success: true };
  } catch (error: any) {
    console.error("Create Account Error:", error);
    return { success: false, error: error.message };
  }
}

/**
 * 9. Delete Digital Account
 */
export async function deleteDigitalAccountAction(accountId: number): Promise<AdminActionResponse> {
  try {
    await verifyAdminOrThrow();

    await prisma.digitalAccount.delete({
      where: { id: accountId },
    });

    revalidatePath("/admin/marketplace");
    revalidatePath("/marketplace");
    revalidatePath("/dashboard/marketplace");
    return { success: true };
  } catch (error: any) {
    console.error("Delete Account Error:", error);
    return { success: false, error: error.message };
  }
}

/**
 * 10. Sync SMM Order Status from Sizzle API & refund if cancelled
 */
export async function syncOrderStatusAction(orderId: number): Promise<AdminActionResponse> {
  try {
    await verifyAdminOrThrow();

    // Query order
    const order = await prisma.smmOrder.findUnique({
      where: { id: orderId },
      include: { user: true },
    });

    if (!order) {
      return { success: false, error: "Order not found in database." };
    }

    if (!order.providerOrderId) {
      return { success: false, error: "No Provider Order ID linked to this order." };
    }

    // Query Sizzle API for status
    const apiRes = await SizzleApi.getOrderStatus(order.providerOrderId);

    if (apiRes.error) {
      return { success: false, error: `Sizzle API status error: ${apiRes.error}` };
    }

    const apiStatusStr = apiRes.status?.toLowerCase() || "";
    let mappedStatus = order.status;

    if (apiStatusStr.includes("completed")) {
      mappedStatus = "COMPLETED";
    } else if (apiStatusStr.includes("processing") || apiStatusStr.includes("progress")) {
      mappedStatus = "PROCESSING";
    } else if (apiStatusStr.includes("pending")) {
      mappedStatus = "PENDING";
    } else if (
      apiStatusStr.includes("cancel") || 
      apiStatusStr.includes("refund") || 
      apiStatusStr.includes("partial")
    ) {
      mappedStatus = "CANCELLED";
    }

    // If status has not changed, return success early
    if (mappedStatus === order.status) {
      return { success: true };
    }

    // If status is CANCELLED (and it wasn't cancelled before), refund user
    if (mappedStatus === "CANCELLED" && order.status !== "CANCELLED") {
      await prisma.$transaction(async (tx) => {
        // 1. Mark order as CANCELLED
        await tx.smmOrder.update({
          where: { id: orderId },
          data: { status: "CANCELLED" },
        });

        // 2. Refund User
        await tx.user.update({
          where: { id: order.userId },
          data: {
            walletBalance: {
              increment: order.amount,
            },
          },
        });

        // 3. Create wallet refund ledger transaction
        await tx.walletTransaction.create({
          data: {
            userId: order.userId,
            amount: order.amount,
            type: "REFUND",
            reference: order.id.toString(),
            description: `Refund SMM Order #${order.providerOrderId} (Provider Cancelled/Partial)`,
          },
        });
      });
    } else {
      // Just update status
      await prisma.smmOrder.update({
        where: { id: orderId },
        data: { status: mappedStatus },
      });
    }

    revalidatePath("/admin/orders");
    revalidatePath("/dashboard/orders");
    revalidatePath("/dashboard");
    return { success: true };
  } catch (error: any) {
    console.error("Sync Order Status Error:", error);
    return { success: false, error: error.message || "Failed to update order status." };
  }
}

