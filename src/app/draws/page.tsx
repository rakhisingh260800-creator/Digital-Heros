"use client";

import { useState } from "react";
import Link from "next/link";
import { Trophy, Calendar, Users, ArrowRight, CheckCircle, ShieldCheck } from "lucide-react";

export default function DrawsPage() {
  const pastDraws = [
    { id: 1, date: "April 1, 2026", winningNumbers: [14, 25, 33, 41, 5], jackpot: "£42,500", winners: 142 },
    { id: 2, date: "March 1, 2026", winningNumbers: [2, 19, 28, 37, 10], jackpot: "£38,200", winners: 118 },
    { id: 3, date: "February 1, 2026", winningNumbers: [8, 15, 22, 30, 44], jackpot: "£35,000", winners: 96 },
  ];

  return (
    <div className="draws-page">
      <header className="page-header container">
        <div className="badge glass-panel">
          <Calendar size={14} className="text-violet" />
          <span>Next Draw: May 1, 2026</span>
        </div>
        <h1 className="grad-text">Monthly Draw Engine</h1>
        <p>Transparent, fair, and impactful. Every entry supports a hero's cause.</p>
      </header>

      <main className="container">
        {/* Next Draw Card */}
        <section className="next-draw-hero glass-panel">
          <div className="draw-hero-content">
            <div className="jackpot-display">
              <span className="label">Expected Jackpot</span>
              <h2 className="amount">£52,400<span className="plus">+</span></h2>
            </div>
            <div className="draw-details">
              <div className="detail-item">
                <Users size={20} className="text-violet" />
                <span>5,240 Participants</span>
              </div>
              <div className="detail-item">
                <ShieldCheck size={20} className="text-emerald" />
                <span>Verified by Smart Logic</span>
              </div>
            </div>
            <div className="draw-cta">
              <Link href="/signup" className="btn-primary full-width">
                Enter Next Draw <ArrowRight size={18} />
              </Link>
              <p>Entry requires 5 verified golf scores.</p>
            </div>
          </div>
          <div className="draw-mechanics">
            <h3>How it works</h3>
            <div className="mechanic-step">
              <div className="step-num">1</div>
              <div>
                <h4>Subscribe & Play</h4>
                <p>Maintain an active subscription and log 5 Stableford scores.</p>
              </div>
            </div>
            <div className="mechanic-step">
              <div className="step-num">2</div>
              <div>
                <h4>Monthly Selection</h4>
                <p>On the 1st of every month, 5 random numbers are generated.</p>
              </div>
            </div>
            <div className="mechanic-step">
              <div className="step-num">3</div>
              <div>
                <h4>Match & Win</h4>
                <p>Match 3, 4, or 5 numbers to win a share of the prize pool.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Prize Distribution */}
        <section className="prize-tiers">
          <div className="section-header">
            <h3>Prize Distribution</h3>
            <p>Fairly distributed based on active subscription counts.</p>
          </div>
          <div className="tier-grid">
            <div className="tier-card glass-panel">
              <div className="tier-header">
                <span className="tier-name">5-Number Match</span>
                <span className="tier-percent">40%</span>
              </div>
              <p className="tier-desc">The ultimate hero reward. Rollover applies if unclaimed.</p>
              <div className="tier-status">Jackpot Eligible</div>
            </div>
            <div className="tier-card glass-panel">
              <div className="tier-header">
                <span className="tier-name">4-Number Match</span>
                <span className="tier-percent">35%</span>
              </div>
              <p className="tier-desc">Split equally among all 4-number match heroes.</p>
              <div className="tier-status">No Rollover</div>
            </div>
            <div className="tier-card glass-panel">
              <div className="tier-header">
                <span className="tier-name">3-Number Match</span>
                <span className="tier-percent">25%</span>
              </div>
              <p className="tier-desc">Our most frequent win category. Constant impact.</p>
              <div className="tier-status">No Rollover</div>
            </div>
          </div>
        </section>

        {/* Past Results */}
        <section className="past-results">
          <div className="section-header">
            <h3>Past Draw Results</h3>
          </div>
          <div className="results-list">
            {pastDraws.map(draw => (
              <div key={draw.id} className="result-item glass-panel">
                <div className="result-meta">
                  <span className="draw-id">Draw #{draw.id}</span>
                  <span className="draw-date">{draw.date}</span>
                </div>
                <div className="result-numbers">
                  {draw.winningNumbers.map((n, i) => (
                    <div key={i} className="num-ball">{n}</div>
                  ))}
                </div>
                <div className="result-stats">
                  <div className="stat">
                    <span className="label">Total Pool</span>
                    <span className="val">{draw.jackpot}</span>
                  </div>
                  <div className="stat">
                    <span className="label">Winners</span>
                    <span className="val">{draw.winners}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <style jsx>{`
        .draws-page {
          padding-top: 120px;
          padding-bottom: 80px;
          min-height: 100vh;
        }

        .page-header {
          text-align: center;
          margin-bottom: 64px;
        }

        .page-header h1 {
          font-size: 4rem;
          margin-bottom: 16px;
        }

        .page-header p {
          font-size: 1.2rem;
          color: var(--text-secondary);
          margin-bottom: 40px;
        }

        .badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 16px;
          border-radius: 100px;
          font-size: 0.9rem;
          font-weight: 600;
          margin-bottom: 24px;
        }

        .next-draw-hero {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 64px;
          padding: 64px;
          margin-bottom: 80px;
        }

        .jackpot-display .label {
          display: block;
          font-size: 0.9rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.1em;
          margin-bottom: 12px;
        }

        .amount {
          font-family: var(--font-primary);
          font-size: 5rem;
          font-weight: 800;
          line-height: 1;
          margin-bottom: 32px;
        }

        .amount .plus {
          color: var(--accent-gold);
          font-size: 3rem;
          vertical-align: top;
        }

        .draw-details {
          display: flex;
          gap: 32px;
          margin-bottom: 48px;
        }

        .detail-item {
          display: flex;
          align-items: center;
          gap: 12px;
          font-weight: 500;
          color: var(--text-secondary);
        }

        .draw-cta p {
          font-size: 0.85rem;
          color: var(--text-muted);
          margin-top: 16px;
          text-align: center;
        }

        .draw-mechanics h3 {
          font-size: 1.75rem;
          margin-bottom: 32px;
        }

        .mechanic-step {
          display: flex;
          gap: 24px;
          margin-bottom: 24px;
        }

        .step-num {
          width: 32px;
          height: 32px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          color: var(--primary-violet);
          flex-shrink: 0;
        }

        .mechanic-step h4 {
          margin-bottom: 4px;
        }

        .mechanic-step p {
          font-size: 0.9rem;
          color: var(--text-secondary);
          line-height: 1.5;
        }

        .prize-tiers {
          margin-bottom: 100px;
        }

        .section-header {
          text-align: center;
          margin-bottom: 48px;
        }

        .section-header h3 {
          font-size: 2.5rem;
          margin-bottom: 8px;
        }

        .tier-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 24px;
        }

        .tier-card {
          padding: 32px;
        }

        .tier-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 16px;
        }

        .tier-name {
          font-weight: 700;
          font-size: 1.1rem;
        }

        .tier-percent {
          font-family: var(--font-primary);
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--primary-violet);
        }

        .tier-desc {
          font-size: 0.9rem;
          color: var(--text-secondary);
          margin-bottom: 24px;
          line-height: 1.5;
        }

        .tier-status {
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          color: var(--text-muted);
          padding-top: 16px;
          border-top: 1px solid var(--border-glass);
        }

        .results-list {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .result-item {
          display: grid;
          grid-template-columns: 150px 1fr 240px;
          align-items: center;
          padding: 32px;
        }

        .result-meta {
          display: flex;
          flex-direction: column;
        }

        .draw-id { font-size: 0.8rem; color: var(--text-muted); text-transform: uppercase; }
        .draw-date { font-weight: 700; font-size: 1.1rem; }

        .result-numbers {
          display: flex;
          justify-content: center;
          gap: 16px;
        }

        .num-ball {
          width: 50px;
          height: 50px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--border-glass);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          font-family: var(--font-primary);
          font-size: 1.25rem;
        }

        .result-stats {
          display: flex;
          justify-content: flex-end;
          gap: 40px;
        }

        .stat {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
        }

        .stat .label { font-size: 0.75rem; color: var(--text-muted); text-transform: uppercase; }
        .stat .val { font-weight: 700; font-size: 1.1rem; }

        .text-violet { color: var(--primary-violet); }
        .text-emerald { color: var(--secondary-emerald); }
        .full-width { width: 100%; justify-content: center; display: flex; align-items: center; gap: 8px; }

        @media (max-width: 1024px) {
          .next-draw-hero { grid-template-columns: 1fr; gap: 48px; }
          .result-item { grid-template-columns: 1fr; gap: 24px; text-align: center; }
          .result-stats { justify-content: center; }
          .stat { align-items: center; }
          .amount { font-size: 3.5rem; }
        }
      `}</style>
    </div>
  );
}
