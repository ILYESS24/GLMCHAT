import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";

// In production, use a proper database and bcrypt for password hashing
// This is a simplified example

interface User {
  id: string;
  email: string;
  name: string;
  password: string; // In production: hashed password
  plan: "free" | "pro" | "enterprise";
}

// Mock user database - replace with real database
const USERS: User[] = [
  {
    id: "1",
    email: "demo@example.com",
    name: "Demo User",
    password: "password123", // In production: bcrypt hash
    plan: "pro",
  },
];

// JWT secret - in production, use env variable
const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key-change-in-production";

// Simple JWT implementation - in production, use jose or jsonwebtoken
function createToken(payload: object): string {
  const header = { alg: "HS256", typ: "JWT" };
  const base64Header = Buffer.from(JSON.stringify(header)).toString("base64url");
  const base64Payload = Buffer.from(JSON.stringify({ ...payload, exp: Date.now() + 7 * 24 * 60 * 60 * 1000 })).toString("base64url");
  // In production, use proper HMAC-SHA256 signing
  const signature = Buffer.from(`${base64Header}.${base64Payload}.${JWT_SECRET}`).toString("base64url");
  return `${base64Header}.${base64Payload}.${signature}`;
}

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();

    // Validate input
    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 }
      );
    }

    // Find user
    const user = USERS.find((u) => u.email === email);
    if (!user) {
      return NextResponse.json(
        { error: "Invalid email or password" },
        { status: 401 }
      );
    }

    // Verify password - in production, use bcrypt.compare
    if (user.password !== password) {
      return NextResponse.json(
        { error: "Invalid email or password" },
        { status: 401 }
      );
    }

    // Create JWT token
    const token = createToken({
      userId: user.id,
      email: user.email,
      name: user.name,
      plan: user.plan,
    });

    // Set HTTP-only cookie
    const cookieStore = await cookies();
    cookieStore.set("auth-token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60, // 7 days
      path: "/",
    });

    // Log audit event
    console.log(`[AUTH] User logged in: ${user.email} at ${new Date().toISOString()}`);

    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        plan: user.plan,
      },
    });
  } catch (error) {
    console.error("[AUTH] Login error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}