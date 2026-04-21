"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Trophy, Heart, Plus, ChevronRight } from "lucide-react";

export default function Home() {
  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-bg-wrapper">
          <Image 
            src="https://images.unsplash.com/photo-1535131749006-b7f58c99034b" 
            alt="Golf Course Sunlight"
            fill
            className="hero-image"
            priority
          />
          <div className="hero-overlay"></div>
        </div>

        <div className="container hero-content">
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className="badge glass-panel">
              <Heart size={14} className="text-violet" />
              <span>Drive Change, One Swing at a Time</span>
            </div>
            <h1 className="hero-title white-text">
              Where <span className="grad-violet-text">Performance</span><br />
              Meets <span className="grad-blue-text">Purpose.</span>
            </h1>
            <p className="hero-description">
              Track your golf scores, enter monthly prize draws, and support your favorite charities. 
              Join a community that wins together and gives back together.
            </p>
            <div className="hero-actions">
              <Link href="/signup" className="btn-primary hero-btn">
                Subscribe Now <ChevronRight size={20} />
              </Link>
              <Link href="/charities" className="btn-secondary hero-btn">
                Explore Charities
              </Link>
            </div>
          </motion.div>

          {/* Tracking Stats */}
          <div className="hero-stats">
            <div className="stat-card glass-panel">
              <span className="stat-val">£142K+</span>
              <span className="stat-label">Raised for Charity</span>
            </div>
            <div className="stat-card glass-panel">
              <span className="stat-val">£50K+</span>
              <span className="stat-label">Monthly Jackpot</span>
            </div>
            <div className="stat-card glass-panel">
              <span className="stat-val">5.2k</span>
              <span className="stat-label">Active Heroes</span>
            </div>
          </div>
        </div>
      </section>

      {/* The Hero Loop */}
      <section className="hero-loop-section container">
        <div className="section-intro">
          <h2 className="section-title grad-text">The Hero Loop</h2>
          <p className="section-desc">A simple journey from score to impact.</p>
        </div>
        
        <div className="loop-grid">
          <div className="loop-card glass-panel">
            <div className="loop-icon-wrapper grad-violet">
              <Trophy size={28} color="white" />
            </div>
            <h3>Track Performance</h3>
            <p>Log your latest Stableford scores and monitor your rolling 5-score average.</p>
          </div>
          <div className="loop-card glass-panel">
            <div className="loop-icon-wrapper" style={{ background: 'rgba(251, 191, 36, 0.1)' }}>
              <Plus size={28} color="var(--accent-gold)" />
            </div>
            <h3>Enter the Draw</h3>
            <p>Every score entry qualifies you for our monthly draw with massive cash prizes.</p>
          </div>
          <div className="loop-card glass-panel">
            <div className="loop-icon-wrapper" style={{ background: 'rgba(16, 185, 129, 0.1)' }}>
              <Heart size={28} color="var(--secondary-emerald)" />
            </div>
            <h3>Empower Charities</h3>
            <p>A portion of your subscription goes directly to a cause you care about.</p>
          </div>
        </div>
      </section>

      <style jsx>{`
        .landing-page {
          overflow-x: hidden;
        }

        .hero {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          padding: 120px 0 80px;
        }

        .hero-bg-wrapper {
          position: absolute;
          inset: 0;
          z-index: -1;
        }

        .hero-image {
          object-fit: cover;
          opacity: 0.5;
        }

        .hero-overlay {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at center, transparent 0%, var(--bg-obsidian) 100%);
        }

        .hero-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }

        .badge {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 8px 20px;
          font-size: 0.9rem;
          font-weight: 600;
          margin-bottom: 32px;
          border-radius: 100px;
        }

        .hero-title {
          font-size: clamp(3rem, 8vw, 5.5rem);
          line-height: 1.05;
          font-weight: 900;
          margin-bottom: 28px;
          letter-spacing: -0.03em;
        }

        .hero-description {
          font-size: clamp(1.1rem, 2vw, 1.35rem);
          color: var(--text-secondary);
          max-width: 700px;
          margin: 0 auto 48px;
          line-height: 1.6;
        }

        .hero-actions {
          display: flex;
          justify-content: center;
          gap: 20px;
          margin-bottom: 100px;
        }

        .hero-btn {
          font-size: 1.1rem;
          padding: 16px 36px;
        }

        .hero-stats {
          width: 100%;
          max-width: 900px;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .stat-card {
          padding: 32px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
        }

        .stat-val {
          font-family: var(--font-primary);
          font-size: 2.25rem;
          font-weight: 800;
          color: white;
        }

        .stat-label {
          font-size: 0.8rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.1em;
          font-weight: 700;
        }

        /* Hero Loop */
        .hero-loop-section {
          padding: 140px 0;
        }

        .section-intro {
          text-align: center;
          margin-bottom: 80px;
        }

        .section-title {
          font-size: 3.5rem;
          font-weight: 800;
          margin-bottom: 16px;
        }

        .section-desc {
          font-size: 1.25rem;
          color: var(--text-secondary);
        }

        .loop-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 32px;
        }

        .loop-card {
          padding: 48px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          transition: transform 0.3s ease;
        }

        .loop-card:hover {
          transform: translateY(-8px);
        }

        .loop-icon-wrapper {
          width: 64px;
          height: 64px;
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 32px;
        }

        .loop-card h3 {
          font-size: 1.5rem;
          margin-bottom: 16px;
        }

        .loop-card p {
          color: var(--text-secondary);
          line-height: 1.6;
          font-size: 1rem;
        }

        .text-violet { color: var(--primary-violet); }
        .grad-violet-text { background: linear-gradient(135deg, #a78bfa 0%, #8b5cf6 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        .grad-blue-text { background: linear-gradient(135deg, #60a5fa 0%, #3b82f6 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }

        @media (max-width: 991px) {
          .loop-grid { grid-template-columns: 1fr; }
          .hero-stats { grid-template-columns: 1fr; }
          .hero-actions { flex-direction: column; }
        }
      `}</style>
    </div>
  );
}
