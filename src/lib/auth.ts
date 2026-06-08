import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import bcrypt from "bcryptjs";

const SECRET = new TextEncoder().encode(process.env.JWT_SECRET || "education-hub-secret-key-32chars!");
const COOKIE = "eduhub_session";

export async function hashPassword(p: string) {
  return bcrypt.hash(p, 12);
}

export async function verifyPassword(p: string, hash: string) {
  return bcrypt.compare(p, hash);
}

export async function createToken(username: string) {
  return new SignJWT({ username, role: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("7d")
    .sign(SECRET);
}

export async function verifyToken(token: string) {
  try {
    const { payload } = await jwtVerify(token, SECRET);
    return payload as { username: string; role: string };
  } catch {
    return null;
  }
}

export async function setSession(token: string) {
  const c = await cookies();
  c.set(COOKIE, token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", maxAge: 604800, path: "/" });
}

export async function getSession() {
  const c = await cookies();
  const t = c.get(COOKIE)?.value;
  if (!t) return null;
  return verifyToken(t);
}

export async function clearSession() {
  const c = await cookies();
  c.delete(COOKIE);
}
