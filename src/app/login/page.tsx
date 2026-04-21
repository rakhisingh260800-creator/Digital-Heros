"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Trophy, ChevronRight, Mail, Lock } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      alert(error.message);
      setLoading(false);
    } else {
      window.location.href = '/dashboard';
    }
  };

  return (
    <div className="login-page">
      <div className="auth-container">
        <Link href="/" className="auth-logo">
          <div className="logo-icon-small grad-violet">
            <Trophy size={18} color="white" />
          </div>
          <span className="logo-text-nav">Digital Heroes</span>
        </Link>

        <div className="auth-card glass-panel">
          <h2>Welcome back</h2>
          <p className="step-desc">Enter your credentials to access your dashboard.</p>

          <form onSubmit={handleLogin}>
            <div className="input-group">
              <label>Email Address</label>
              <div className="input-wrapper">
                <Mail size={18} className="input-icon" />
                <input
                  type="email"
                  placeholder="name@email.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="input-group">
              <label>Password</label>
              <div className="input-wrapper">
                <Lock size={18} className="input-icon" />
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn-primary full-width" disabled={loading}>
              {loading ? 'Entering...' : 'Login to Dashboard'} <ChevronRight size={18} />
            </button>
          </form>

          <p className="auth-footer">
            New here? <Link href="/signup">Become a Hero</Link>
          </p>
        </div>
      </div>

      <style jsx>{`
        .login-page {
          min-height: 100vh;
          background: var(--bg-obsidian);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px 20px;
        }

        .auth-container {
          width: 100%;
          max-width: 450px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 32px;
        }

        .auth-logo {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .logo-text {
          font-family: var(--font-primary);
          font-weight: 800;
          font-size: 1.5rem;
          color: white;
        }

        .auth-card {
          width: 100%;
          padding: 48px;
        }

        h2 { font-size: 2rem; margin-bottom: 8px; text-align: center; }
        .step-desc { text-align: center; color: var(--text-secondary); margin-bottom: 32px; }

        .input-group {
          margin-bottom: 20px;
        }

        .input-group label {
          display: block;
          font-size: 0.9rem;
          margin-bottom: 8px;
          color: var(--text-secondary);
        }

        .input-wrapper {
          position: relative;
          display: flex;
          align-items: center;
        }

        .input-icon {
          position: absolute;
          left: 14px;
          color: var(--text-muted);
        }

        input {
          width: 100%;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border-glass);
          padding: 14px 14px 14px 44px;
          border-radius: 12px;
          color: white;
          outline: none;
          transition: all 0.2s ease;
        }

        input:focus {
          border-color: var(--primary-violet);
          background: rgba(255, 255, 255, 0.05);
        }

        .full-width {
          width: 100%;
          justify-content: center;
          margin-top: 12px;
        }

        .auth-footer {
          margin-top: 24px;
          text-align: center;
          color: var(--text-muted);
          font-size: 0.9rem;
        }

        .auth-footer a {
          color: var(--primary-violet);
          font-weight: 600;
        }
      `}</style>
    </div>
  );
}
