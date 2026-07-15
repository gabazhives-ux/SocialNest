"use server";

import { prisma } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { revalidatePath } from "next/cache";
import { writeFile, mkdir } from "fs/promises";
import { join } from "path";

export interface DepositResponse {
  success: boolean;
  error?: string;
}

/**
 * Submit a manual deposit proof
 */
export async function createDepositAction(
  prevState: any,
  formData: FormData
): Promise<DepositResponse> {
  const user = await getSessionUser();
  if (!user) {
    return { success: false, error: "Session expired. Please log in again." };
  }

  const amountStr = formData.get("amount") as string;
  const transactionId = formData.get("transactionId") as string;
  const receiptFile = formData.get("receiptFile") as File | null;

  if (!amountStr || !transactionId) {
    return { success: false, error: "Please enter the amount and transaction reference ID." };
  }

  const amount = parseFloat(amountStr);
  if (isNaN(amount) || amount < 1000) {
    return { success: false, error: "Minimum deposit amount is ₦1,000." };
  }

  try {
    // Check if transaction ID has already been submitted
    const existingDeposit = await prisma.deposit.findUnique({
      where: { transactionId: transactionId.trim() },
    });

    if (existingDeposit) {
      return {
        success: false,
        error: "This Transaction ID has already been submitted. If you made a mistake, contact support.",
      };
    }

    let receiptImagePath = "";

    // Handle receipt file upload if provided
    if (receiptFile && receiptFile.size > 0 && receiptFile.name !== "undefined") {
      try {
        const bytes = await receiptFile.arrayBuffer();
        const buffer = Buffer.from(bytes);
        
        // Setup upload directory
        const uploadDir = join(process.cwd(), "public", "uploads");
        await mkdir(uploadDir, { recursive: true });

        // Build unique filename
        const cleanFileName = receiptFile.name.replace(/[^a-zA-Z0-9.-]/g, "_");
        const filename = `${Date.now()}_${cleanFileName}`;
        const filepath = join(uploadDir, filename);

        // Write file to filesystem
        await writeFile(filepath, buffer);
        receiptImagePath = `/uploads/${filename}`;
      } catch (uploadError) {
        console.error("Receipt Image Upload Error:", uploadError);
        return { success: false, error: "Failed to upload receipt screenshot. Please try again." };
      }
    } else {
      return { success: false, error: "Please upload your transfer receipt screenshot." };
    }

    // Create deposit request record
    await prisma.deposit.create({
      data: {
        userId: user.id,
        amount,
        transactionId: transactionId.trim(),
        receiptImage: receiptImagePath,
        status: "PENDING",
      },
    });

    revalidatePath("/dashboard");
    revalidatePath("/dashboard/wallet");
    
    return { success: true };
  } catch (error) {
    console.error("Create Deposit Server Action Error:", error);
    return { success: false, error: "A server error occurred. Please try again later." };
  }
}
