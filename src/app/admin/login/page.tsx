"use client";
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import { SITE_NAME } from "@/lib/utils";

export default function AdminLoginPage() {
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true); setError("");
    const fd = new FormData(e.currentTarget);
    const res = await fetch("/api/auth/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ username: fd.get("username"), password: fd.get("password") }) });
    setLoading(false);
    if (res.ok) router.push("/admin/dashboard");
    else setError("Invalid username or password");
  }

  return (
    <div className="min-h-screen bg-gradient-premium flex items-center justify-center p-4">
      <div className="bg-navy-light/80 backdrop-blur border border-white/10 rounded-2xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <Image src="/logo.svg" alt={SITE_NAME} width={64} height={64} className="mx-auto rounded-full mb-4 border-2 border-accent-cyan" />
          <h1 className="text-2xl font-bold">Admin Login</h1>
          <p className="text-white/60 text-sm mt-1">{SITE_NAME}</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input name="username" placeholder="Username" required className="input-field" autoComplete="username" />
          <div className="relative">
            <input name="password" type={show ? "text" : "password"} placeholder="Password" required className="input-field pr-12" autoComplete="current-password" />
            <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white">
              {show ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
          <label className="flex items-center gap-2 text-sm text-white/60"><input type="checkbox" name="remember" className="rounded" /> Remember Me</label>
          {error && <p className="text-red-400 text-sm">{error}</p>}
          <button type="submit" disabled={loading} className="btn-primary w-full">{loading ? "Logging in..." : "Login"}</button>
        </form>
      </div>
    </div>
  );
}
