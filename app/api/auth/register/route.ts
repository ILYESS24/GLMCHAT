import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";

// In production, use proper validation library like Zod
function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validatePassword(password: string): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  if (password.length < 8) errors.push("Password must be at least 8 characters");
  if (!/[A-Z]/.test(password)) errors.push("Password must contain an uppercase letter");
  if (!/[a-z]/.test(password)) errors.push("Password must contain a lowercase letter");
  if (!/[0-9]/.test(password)) errors.push("Password must contain a number");
  return { valid: errors.length === 0, errors };
}

// Simple JWT implementation
function createToken(payload: object): string {
  const header = { alg: "HS256", typ: "JWT" };
  const base64Header = Buffer.from(JSON.stringify(header)).toString("base64url");
  const base64Payload = Buffer.from(
    JSON.stringify({ ...payload, exp: Date.now() + 7 * 24 * 60 * 60 * 1000 })
  ).toString("base64url");
  const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key";
  const signature = Buffer.from(`${base64Header}.${base64Payload}.${JWT_SECRET}`).toString("base64url");
  return `${base64Header}.${base64Payload}.${signature}`;
}

export async function POST(request: NextRequest) {
  try {
    const { name, email, password } = await request.json();

    // Validate input
    if (!name || !email || !password) {
      return NextResponse.json(
        { error: "Name, email, and password are required" },
        { status: 400 }
      );
    }

    if (!validateEmail(email)) {
      return NextResponse.json(
        { error: "Invalid email format" },
        { status: 400 }
      );
    }

    const passwordValidation = validatePassword(password);
    if (!passwordValidation.valid) {
      return NextResponse.json(
        { error: passwordValidation.errors[0] },
        { status: 400 }
      );
    }

    // In production: Check if email already exists in database
    // In production: Hash password with bcrypt
    // In production: Save user to database

    // Create new user (mock)
    const newUser = {
      id: `user_${Date.now()}`,
      email,
      name,
      plan: "free" as const,
    };

    // Create JWT token
    const token = createToken({
      userId: newUser.id,
      email: newUser.email,
      name: newUser.name,
      plan: newUser.plan,
    });

    // Set HTTP-only cookie
    const cookieStore = await cookies();
    cookieStore.set("auth-token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60,
      path: "/",
    });

    // Log audit event
    console.log(`[AUTH] New user registered: ${email} at ${new Date().toISOString()}`);

    return NextResponse.json({
      success: true,
      user: newUser,
    });
  } catch (error) {
    console.error("[AUTH] Registration error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}