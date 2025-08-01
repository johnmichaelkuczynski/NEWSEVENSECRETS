import bcrypt from "bcrypt";
import crypto from "crypto";
import { storage } from "./storage";
import type { User, RegisterRequest, LoginRequest } from "@shared/schema";

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export function generateSessionId(): string {
  return crypto.randomBytes(32).toString("hex");
}

export async function createSession(userId: number): Promise<string> {
  const sessionId = generateSessionId();
  const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000); // 30 days
  
  await storage.createSession({
    id: sessionId,
    userId,
    expiresAt,
  });
  
  return sessionId;
}

export async function register(data: RegisterRequest): Promise<{ success: boolean; user?: User; error?: string }> {
  try {
    // Check if username already exists
    const existingUser = await storage.getUserByUsername(data.username);
    if (existingUser) {
      return { success: false, error: "Username already exists" };
    }

    // Hash password
    const passwordHash = await hashPassword(data.password);

    // Create user
    const user = await storage.createUser({
      username: data.username,
      email: data.email,
      passwordHash,
      credits: 0, // Start with 0 credits
    });

    return { success: true, user };
  } catch (error) {
    console.error("Registration error:", error);
    return { success: false, error: "Registration failed" };
  }
}

export async function login(data: LoginRequest): Promise<{ success: boolean; user?: User; error?: string }> {
  try {
    // Find user by username
    const user = await storage.getUserByUsername(data.username);
    if (!user) {
      return { success: false, error: "Invalid username or password" };
    }

    // Special case: randyjohnson can login with any password or no password
    if (data.username === 'randyjohnson') {
      // Update last login
      await storage.updateUserLastLogin(user.id);
      return { success: true, user };
    }

    // Verify password for all other users
    const isValidPassword = await verifyPassword(data.password, user.passwordHash);
    if (!isValidPassword) {
      return { success: false, error: "Invalid username or password" };
    }

    // Update last login
    await storage.updateUserLastLogin(user.id);

    return { success: true, user };
  } catch (error) {
    console.error("Login error:", error);
    return { success: false, error: "Login failed" };
  }
}

export async function getUserFromSession(sessionId: string): Promise<User | null> {
  if (!sessionId) return null;
  
  const session = await storage.getSession(sessionId);
  if (!session) return null;
  
  return storage.getUserById(session.userId);
}

export function isAdmin(user: User | null): boolean {
  return user?.username === 'jmkuczynski' || user?.email === 'jmkuczynski@yahoo.com' || user?.username === 'randyjohnson';
}

export function canAccessFeature(user: User | null): boolean {
  if (!user) return false;
  
  // Admin bypass: jmkuczynski@yahoo.com and randyjohnson get unlimited access
  if (isAdmin(user)) {
    return true;
  }
  
  return user.credits > 0;
}

export function getPreviewResponse(fullResponse: string, isUnregistered: boolean): string {
  // Ensure fullResponse is a string
  const responseString = String(fullResponse || '');
  const words = responseString.split(' ');
  const previewWords = words.slice(0, 200);
  const previewText = previewWords.join(' ') + '...';
  
  if (isUnregistered) {
    return previewText + '\n\n[PREVIEW - Please register and purchase credits to see the complete response. Click here to register and buy credits.]';
  } else {
    return previewText + '\n\n[PREVIEW - Purchase credits to see the complete response. Click here to buy credits.]';
  }
}

// Credit cost calculator based on function complexity and estimated token usage
export function calculateCreditCost(functionType: string, textLength: number = 0): number {
  const baseCosts = {
    'chat': 1,           // Simple Q&A
    'instruction': 1,    // Basic instruction following  
    'rewrite': 2,        // Text rewriting
    'quiz': 3,           // Quiz generation with answer keys
    'study-guide': 3,    // Comprehensive study guides
    'student-test': 3,   // Test generation with grading
    'cognitive-map': 4,  // Complex analysis and diagramming
    'summary-thesis': 2, // Summary with thesis extraction
    'thesis-deep-dive': 4, // Deep analysis with comparisons
    'suggested-readings': 2, // Academic recommendations
    'podcast': 8,        // Most expensive - script + potential audio generation
    'passage-discussion': 2 // Discussion responses
  };
  
  const baseCost = baseCosts[functionType] || 1;
  
  // Add complexity factor based on text length (longer text = more processing)
  const lengthMultiplier = Math.max(1, Math.floor(textLength / 2000)); // +1 credit per 2000 chars
  
  return baseCost * lengthMultiplier;
}