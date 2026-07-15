"use server";

import { prisma } from "@/lib/db";
import { createSession, destroySession, hashPassword, comparePassword } from "@/lib/auth";
import { redirect } from "next/navigation";

export interface AuthResponse {
  success: boolean;
  error?: string;
}

/**
 * Handle user registration
 */
export async function registerAction(prevState: any, formData: FormData): Promise<AuthResponse> {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const phone = formData.get("phone") as string;

  if (!name || !email || !password) {
    return { success: false, error: "Name, email, and password are required fields." };
  }

  try {
    // Check if email already registered
    const existingUser = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
    });

    if (existingUser) {
      return { success: false, error: "This email address is already registered." };
    }

    // Hash password and create user
    const hashedPassword = await hashPassword(password);
    const newUser = await prisma.user.create({
      data: {
        name,
        email: email.toLowerCase(),
        password: hashedPassword,
        phone: phone || null,
        walletBalance: 0.0,
        role: "USER",
        status: "ACTIVE",
      },
    });

    // Create session cookie
    await createSession(newUser.id, newUser.email, newUser.role);
    
    // We will handle redirect on the client side based on success: true, 
    // or let it return success here. Returning success is safer to avoid redirect issues in try/catch.
    return { success: true };
  } catch (error) {
    console.error("Registration Server Action Error:", error);
    return { success: false, error: "A server error occurred. Please try again later." };
  }
}

/**
 * Handle user login
 */
export async function loginAction(prevState: any, formData: FormData): Promise<AuthResponse> {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!email || !password) {
    return { success: false, error: "Please enter both email and password." };
  }

  try {
    // Find user
    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
    });

    if (!user) {
      return { success: false, error: "Invalid email or password." };
    }

    if (user.status === "BLOCKED") {
      return { success: false, error: "Your account has been suspended. Please contact customer support." };
    }

    // Verify password
    const passwordMatch = await comparePassword(password, user.password);
    if (!passwordMatch) {
      return { success: false, error: "Invalid email or password." };
    }

    // Create session cookie
    await createSession(user.id, user.email, user.role);

    return { success: true, error: user.role }; // Pass role back in error field as a shortcut to know where to redirect
  } catch (error) {
    console.error("Login Server Action Error:", error);
    return { success: false, error: "A server error occurred. Please try again." };
  }
}

/**
 * Handle user logout
 */
export async function logoutAction() {
  await destroySession();
  redirect("/login");
}
