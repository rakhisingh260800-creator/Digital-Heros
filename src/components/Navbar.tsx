"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Trophy, LayoutDashboard, ShieldCheck, LogOut } from "lucide-react";
import { clsx } from "clsx";
import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
  const pathname = usePathname();
  const { user, profile, signOut } = useAuth();
  const isAuthPage = pathname === '/login' || pathname === '/signup';

  if (isAuthPage) return null;

  return (
    <nav className="nav-container-fixed">
      <div className="nav-glass">
        <Link href="/" className="nav-logo">
          <div className="logo-icon-small grad-violet">
            <Trophy size={16} color="white" />
          </div>
          <span className="logo-text-nav">Digital Heroes</span>
        </Link>

        <div className="nav-center-links">
          <Link href="/draws" className={clsx("nav-item", pathname === '/draws' && "active")}>
            Draws
          </Link>
          <Link href="/charities" className={clsx("nav-item", pathname === '/charities' && "active")}>
            Charities
          </Link>
        </div>

        <div className="nav-right-actions">
          {user ? (
            <>
              <Link href="/dashboard" className={clsx("nav-item-icon", pathname === '/dashboard' && "active")}>
                <LayoutDashboard size={18} />
                <span className="nav-label">Dashboard</span>
              </Link>
              {profile?.role === 'admin' && (
                <Link href="/admin" className={clsx("nav-item-icon", pathname === '/admin' && "active")}>
                  <ShieldCheck size={18} />
                  <span className="nav-label">Admin</span>
                </Link>
              )}
              <div className="nav-divider"></div>
              <button onClick={signOut} className="nav-signout">
                <LogOut size={18} />
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="btn-nav-secondary">Login</Link>
              <Link href="/signup" className="btn-nav-primary">Join Now</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
