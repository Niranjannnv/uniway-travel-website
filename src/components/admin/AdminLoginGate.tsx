"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Eye, EyeOff, Lock, ShieldCheck } from "lucide-react";
import { adminInputStyle } from "@/components/admin/AdminUiPrimitives";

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
      const json = (await res.json()) as { ok?: boolean; error?: string; username?: string };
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
    <div
      style={{
        minHeight: "100dvh",
        backgroundColor: "#070B12",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px 16px",
        position: "relative",
      }}
    >
      <div className="editorial-grid-bg" />
      <div
        style={{
          position: "relative",
          zIndex: 2,
          width: "100%",
          maxWidth: "430px",
          borderRadius: "24px",
          border: "1px solid rgba(255, 255, 255, 0.16)",
          background: "linear-gradient(145deg, rgba(16, 26, 42, 0.86), rgba(8, 13, 22, 0.97))",
          backdropFilter: "blur(24px)",
          boxShadow: "0 28px 80px rgba(0, 0, 0, 0.72)",
          padding: "32px 26px",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "22px" }}>
          <Link
            href="/"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              fontSize: "0.78rem",
              color: "rgba(247, 245, 239, 0.7)",
              textDecoration: "none",
            }}
          >
            <ArrowLeft size={14} /> Back to Website
          </Link>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              fontSize: "0.68rem",
              fontFamily: "var(--font-mono)",
              color: "#5EEAD4",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
            }}
          >
            <ShieldCheck size={14} /> Scrypt Protected
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "18px" }}>
          <div
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "12px",
              background: "linear-gradient(135deg, rgba(94, 234, 212, 0.2), rgba(243, 217, 139, 0.15))",
              border: "1px solid rgba(94, 234, 212, 0.45)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#F3D98B",
            }}
          >
            <Lock size={20} />
          </div>
          <div>
            <h1 style={{ fontFamily: "var(--font-heading)", fontSize: "1.65rem", color: "#FFFFFF", margin: 0 }}>
              Uniway Admin
            </h1>
            <p style={{ fontSize: "0.8rem", color: "rgba(247, 245, 239, 0.65)", margin: 0 }}>
              Authorized control panel sign-in
            </p>
          </div>
        </div>

        {error && (
          <div
            role="alert"
            style={{
              marginBottom: "16px",
              padding: "10px 12px",
              borderRadius: "10px",
              background: "rgba(239, 68, 68, 0.14)",
              border: "1px solid rgba(239, 68, 68, 0.4)",
              color: "#FCA5A5",
              fontSize: "0.82rem",
            }}
          >
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <label style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <span style={{ fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#5EEAD4" }}>
              Admin Username
            </span>
            <input
              type="text"
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              style={adminInputStyle}
            />
          </label>

          <label style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <span style={{ fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#5EEAD4" }}>
              Admin Password
            </span>
            <div style={{ position: "relative" }}>
              <input
                type={showPass ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                style={{ ...adminInputStyle, paddingRight: "42px" }}
              />
              <button
                type="button"
                aria-label={showPass ? "Hide password" : "Show password"}
                onClick={() => setShowPass((v) => !v)}
                style={{
                  position: "absolute",
                  right: "8px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  background: "none",
                  border: "none",
                  color: "rgba(247, 245, 239, 0.68)",
                  padding: "4px",
                }}
              >
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </label>

          <button
            type="submit"
            disabled={loading}
            className="uniway-btn"
            style={{ width: "100%", justifyContent: "center", padding: "12px 18px", marginTop: "4px" }}
          >
            <span>{loading ? "Verifying..." : "Unlock Admin Console"}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
