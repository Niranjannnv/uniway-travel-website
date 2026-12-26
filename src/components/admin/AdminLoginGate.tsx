"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Eye, EyeOff, Lock, ShieldCheck, User } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function AdminLoginGate({
  onAuthenticated,
}: {
  onAuthenticated: (username: string) => void;
}) {
  const [username, setUsername] = useState("uniway-admin");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!username.trim() || !password) {
      setError("Enter both username and password.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/admin/auth/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: username.trim(), password }),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        error?: string;
        username?: string;
      };
      if (!res.ok || !json.ok) {
        setError(json.error || "Invalid credentials.");
        return;
      }
      setPassword("");
      onAuthenticated(json.username || username.trim());
    } catch {
      setError("Unable to verify credentials right now.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-slate-950 px-4 py-10">
      {/* Scenic Travel Background Image */}
      <img
        src="/images/destinations_hero.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center scale-105"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-slate-950/65 via-slate-900/45 to-teal-950/60"
      />

      {/* Frosted Light Glass Login Card */}
      <div className="relative z-10 w-full max-w-md overflow-hidden rounded-3xl border border-white/75 bg-white/85 p-7 text-slate-900 shadow-[0_24px_80px_rgba(15,23,42,0.42)] backdrop-blur-2xl sm:p-8">
        <div className="mb-6 flex items-center justify-between gap-2">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 transition-colors hover:text-slate-950"
          >
            <ArrowLeft className="size-3.5" /> Back to Website
          </Link>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-700/20 bg-teal-50/90 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-teal-800">
            <ShieldCheck className="size-3.5 text-teal-700" /> Scrypt Protected
          </span>
        </div>

        <div className="mb-6 flex flex-col items-center text-center">
          <div className="mb-3 flex size-14 items-center justify-center rounded-2xl border border-slate-200/80 bg-white shadow-md">
            <img
              src="/images/uniway-emblem.png"
              alt="Uniway Travel"
              className="size-9 object-contain"
            />
          </div>
          <h1
            className="text-2xl font-semibold tracking-tight text-slate-950"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Uniway Admin
          </h1>
          <p className="mt-1 text-xs text-slate-600">
            Sign in to manage destinations, packages, media & enquiries
          </p>
        </div>

        {error && (
          <Alert
            variant="destructive"
            className="mb-4 border-red-300 bg-red-50 text-red-900"
          >
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Label
              htmlFor="admin-user"
              className="text-xs font-semibold uppercase tracking-wider text-slate-700"
            >
              Admin Username
            </Label>
            <div className="relative">
              <User className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
              <Input
                id="admin-user"
                type="text"
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="h-11 rounded-xl border-slate-300/90 bg-white/90 pl-10 text-slate-900 placeholder:text-slate-400 focus-visible:border-teal-600 focus-visible:ring-teal-600/20"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label
              htmlFor="admin-pass"
              className="text-xs font-semibold uppercase tracking-wider text-slate-700"
            >
              Admin Password
            </Label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
              <Input
                id="admin-pass"
                type={showPass ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className="h-11 rounded-xl border-slate-300/90 bg-white/90 pl-10 pr-10 text-slate-900 placeholder:text-slate-400 focus-visible:border-teal-600 focus-visible:ring-teal-600/20"
              />
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label={showPass ? "Hide password" : "Show password"}
                onClick={() => setShowPass((v) => !v)}
                className="absolute right-1.5 top-1/2 -translate-y-1/2 text-slate-500 hover:bg-slate-200/70 hover:text-slate-900"
              >
                {showPass ? (
                  <EyeOff className="size-4" />
                ) : (
                  <Eye className="size-4" />
                )}
              </Button>
            </div>
          </div>

          <Button
            type="submit"
            size="lg"
            disabled={loading}
            className="mt-2 h-11 w-full rounded-xl bg-slate-900 font-semibold text-white shadow-lg transition-all hover:bg-slate-800"
          >
            {loading ? "Verifying..." : "Login to Admin Console"}
          </Button>
        </form>
      </div>
    </div>
  );
}
