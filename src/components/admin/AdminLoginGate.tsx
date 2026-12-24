"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Eye, EyeOff, Lock, ShieldCheck } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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
    <div className="relative flex min-h-dvh items-center justify-center bg-background px-4 py-8">
      <div className="editorial-grid-bg" />
      <Card className="relative z-10 w-full max-w-md border-white/15 bg-card/90 shadow-2xl">
        <CardHeader className="gap-4 pb-2">
          <div className="flex items-center justify-between gap-2">
            <Button variant="ghost" size="sm" asChild className="-ml-2 h-8 text-muted-foreground">
              <Link href="/">
                <ArrowLeft className="size-3.5" /> Back to Website
              </Link>
            </Button>
            <Badge variant="accent" className="gap-1.5 font-mono text-[11px] uppercase tracking-wider">
              <ShieldCheck className="size-3.5" /> Scrypt Protected
            </Badge>
          </div>

          <div className="flex items-center gap-3.5 pt-1">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-teal-400/40 bg-gradient-to-br from-teal-500/20 to-primary/15 text-primary">
              <Lock className="size-5" />
            </div>
            <div>
              <CardTitle className="text-2xl text-white">Uniway Admin</CardTitle>
              <CardDescription>Authorized control panel sign-in</CardDescription>
            </div>
          </div>
        </CardHeader>

        <CardContent className="pt-2">
          {error && (
            <Alert variant="destructive" className="mb-4">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="admin-user">Admin Username</Label>
              <Input
                id="admin-user"
                type="text"
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="admin-pass">Admin Password</Label>
              <div className="relative">
                <Input
                  id="admin-pass"
                  type={showPass ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="pr-10"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  aria-label={showPass ? "Hide password" : "Show password"}
                  onClick={() => setShowPass((v) => !v)}
                  className="absolute top-1/2 right-1 -translate-y-1/2 text-muted-foreground hover:text-white"
                >
                  {showPass ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </Button>
              </div>
            </div>

            <Button type="submit" size="lg" disabled={loading} className="mt-1 w-full">
              {loading ? "Verifying..." : "Unlock Admin Console"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
