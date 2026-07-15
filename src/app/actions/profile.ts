"use server";

import { prisma } from "@/lib/db";
import { getSessionUser, hashPassword, comparePassword } from "@/lib/auth";
import { revalidatePath } from "next/cache";

export interface ProfileResponse {
  success: boolean;
  error?: string;
}

/**
 * Update user password
 */
export async function updatePasswordAction(
  prevState: any,
  formData: FormData
): Promise<ProfileResponse> {
  const user = await getSessionUser();
  if (!user) {
    return { success: false, error: "Session expired. Please log in again." };
  }

  const currentPassword = formData.get("currentPassword") as string;
  const newPassword = formData.get("newPassword") as string;
  const confirmPassword = formData.get("confirmPassword") as string;

  if (!currentPassword || !newPassword || !confirmPassword) {
    return { success: false, error: "All password fields are required." };
  }

  if (newPassword !== confirmPassword) {
    return { success: false, error: "New password and confirmation do not match." };
  }

  if (newPassword.length < 6) {
    return { success: false, error: "New password must be at least 6 characters long." };
  }

  try {
    // Fetch user from DB to verify current password
    const dbUser = await prisma.user.findUnique({
      where: { id: user.id },
    });

    if (!dbUser) {
      return { success: false, error: "User not found." };
    }

    // Compare passwords
    const matches = await comparePassword(currentPassword, dbUser.password);
    if (!matches) {
      return { success: false, error: "Incorrect current password." };
    }

    // Hash new password and update
    const hashed = await hashPassword(newPassword);
    await prisma.user.update({
      where: { id: user.id },
      data: {
        password: hashed,
      },
    });

    revalidatePath("/dashboard/profile");
    return { success: true };
  } catch (error) {
    console.error("Update Password Error:", error);
    return { success: false, error: "A server error occurred. Please try again." };
  }
}
