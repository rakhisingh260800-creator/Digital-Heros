"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { 
  Trophy, Heart, Calendar, TrendingUp, 
  Plus, Edit2, History, CreditCard, 
  CheckCircle2, AlertCircle, ExternalLink,
  ChevronRight
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/lib/supabase";

export default function Dashboard() {
  const { user, profile, loading: authLoading } = useAuth();
  const [scores, setScores] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [newScore, setNewScore] = useState(0);
  const [newDate, setNewDate] = useState("");

  const charities = [
    { id: '1', name: "Green Fairways Foundation", description: "Youth development through sport.", image_url: "https://images.unsplash.com/photo-1593113598332-cd288d649433" },
    { id: '2', name: "Mental Health Mates", description: "Supporting mental wellness in athletes.", image_url: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b" },
  ];

  const selectedCharity = charities.find(c => c.id === profile?.charity_id) || charities[0];

  useEffect(() => {
    if (user) fetchScores();
  }, [user]);

  const fetchScores = async () => {
    const { data, error } = await supabase
      .from('scores')
      .select('*')
      .eq('user_id', user?.id)
      .order('date', { ascending: false })
      .limit(5);

    if (!error) setScores(data);
    setLoading(false);
  };

  const handleAddScore = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newScore <= 0 || newScore > 45) {
      alert("Score must be between 1 and 45 (Stableford).");
      return;
    }
    if (!newDate) {
      alert("Please select a date.");
      return;
    }
    
    if (scores.some(s => s.date === newDate)) {
      alert("Only one score permitted per date. Please edit or delete the existing entry.");
      return;
    }

    const { error } = await supabase
      .from('scores')
      .insert({ user_id: user?.id, score: newScore, date: newDate });

    if (error) alert(error.message);
    else {
      fetchScores();
      setNewScore(0);
      setNewDate("");
    }
  };

  const handleDeleteScore = async (id: string) => {
    const { error } = await supabase.from('scores').delete().eq('id', id);
    if (error) alert(error.message);
    else fetchScores();
  };

  if (authLoading || loading) return <div className="loading-state">Empowering Hero...</div>;
  if (!user) return <div className="auth-error">Please login to access your dashboard.</div>;

  return (
    <div className="dashboard">
      <header className="dash-header">
        <div className="container header-content">
          <div className="user-welcome">
            <h1>Welcome back, <span className="grad-hero">{user.user_metadata?.full_name?.split(' ')[0] || 'Hero'}</span>.</h1>
            <p>You're making a difference today.</p>
          </div>
          <div className="subscription-badge glass-panel">
            <CheckCircle2 size={16} className="text-emerald" />
            <span>Active Support</span>
            <span className="dot"></span>
            <span className="renewal">Renews {profile?.subscription_renewal || 'Soon'}</span>
          </div>
        </div>
      </header>

      <main className="container dash-grid">
        {/* Left Column: Scores */}
        <div className="dash-column">
          <section className="glass-panel score-manager">
            <div className="card-header">
              <div className="icon-box grad-violet">
                <Trophy size={20} color="white" />
              </div>
              <div>
                <h3>Score Center</h3>
                <p>Latest 5 Stableford Scores</p>
              </div>
            </div>

            <form className="score-form" onSubmit={handleAddScore}>
              <div className="input-row">
                <input 
                  type="number" 
                  placeholder="Score (1-45)" 
                  min="1" max="45"
                  value={newScore}
                  onChange={(e) => setNewScore(Number(e.target.value))}
                  required
                />
                <input 
                  type="date"
                  value={newDate}
                  onChange={e => setNewDate(e.target.value)}
                  required
                />
                <button type="submit" className="btn-primary btn-icon">
                  <Plus size={20} />
                </button>
              </div>
            </form>

            <div className="score-list">
              {scores.map((s, i) => (
                <div key={s.id} className="score-item" style={{ opacity: 1 - i * 0.15 }}>
                  <div className="score-val">{s.score}</div>
                  <div className="score-details">
                    <span className="score-date">{new Date(s.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                    <span className="score-label">Points</span>
                  </div>
                  <button className="score-action">
                    <Edit2 size={14} />
                  </button>
                </div>
              ))}
            </div>

            <div className="avg-box">
              <div className="avg-label">Rolling Average</div>
              <div className="avg-value">
                {scores.length > 0 
                  ? Math.round(scores.reduce((a, b) => a + b.score, 0) / scores.length) 
                  : '0'}
              </div>
            </div>
          </section>

          <section className="glass-panel draw-participation">
            <div className="card-header">
              <div className="icon-box grad-text" style={{ background: 'rgba(255,255,255,0.05)' }}>
                <Calendar size={20} />
              </div>
              <div>
                <h3>Monthly Draw</h3>
                <p>Results on May 1st</p>
              </div>
            </div>
            <div className="draw-status">
              <div className="jackpot-info">
                <span>Current Jackpot</span>
                <div className="jackpot-value">£52,400.00</div>
              </div>
              <div className="participation-status">
                <div className="status-indicator">
                  <div className="pulse"></div>
                  <span>Participation Active</span>
                </div>
                <p>5/5 scores verified for April draw.</p>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column: Charity & Winnings */}
        <div className="dash-column">
          <section className="glass-panel charity-card">
            <div className="charity-image-wrapper">
              {selectedCharity.image_url ? (
                <Image 
                  src={selectedCharity.image_url}
                  alt={selectedCharity.name}
                  fill
                  style={{ objectFit: 'cover' }}
                />
              ) : (
                <div className="charity-placeholder grad-violet">
                  <Heart size={48} color="white" />
                </div>
              )}
              <div className="charity-overlay"></div>
              <div className="charity-badge">
                <Heart size={14} fill="white" />
                <span>Selected Cause</span>
              </div>
            </div>
            <div className="charity-content">
              <h3>{selectedCharity.name}</h3>
              <p>{selectedCharity.description}</p>
              <div className="contribution-meta">
                <div className="meta-item">
                  <span className="label">Monthly Contribution</span>
                  <span className="value text-emerald">{profile?.charity_percent || 10}%</span>
                </div>
                <div className="meta-item">
                  <span className="label">Total Generated</span>
                  <span className="value">£124.50</span>
                </div>
              </div>
              <button className="btn-secondary full-width">
                Change Charity <ChevronRight size={16} />
              </button>
            </div>
          </section>

          <section className="glass-panel winnings-card">
            <div className="card-header">
              <div className="icon-box" style={{ background: 'rgba(251, 191, 36, 0.1)', color: 'var(--accent-gold)' }}>
                <TrendingUp size={20} />
              </div>
              <div>
                <h3>Winnings Overview</h3>
                <p>Career earnings & status</p>
              </div>
            </div>
            <div className="winnings-stats">
              <div className="winning-row">
                <span className="label">Total Won</span>
                <span className="value">£{(profile?.total_won || 0).toFixed(2)}</span>
              </div>
              <div className="winning-row">
                <span className="label">Current Claim</span>
                <span className={`status-pill ${(profile?.payment_status || 'none').toLowerCase()}`}>
                  {profile?.payment_status || 'No Winnings'}
                </span>
              </div>
            </div>
            {profile?.payment_status === 'Pending' && (
              <div className="proof-upload glass-panel">
                <AlertCircle size={16} className="text-gold" />
                <div>
                  <p>Winner verification required</p>
                  <button className="upload-link">Upload score proof <ExternalLink size={12} /></button>
                </div>
              </div>
            )}
          </section>
        </div>
      </main>

      <style jsx>{`
        .dashboard {
          padding-top: 40px;
          padding-bottom: 80px;
          min-height: 100vh;
        }

        .dash-header {
          margin-bottom: 48px;
        }

        .header-content {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
        }

        .user-welcome h1 {
          font-size: 2.5rem;
          margin-bottom: 4px;
        }

        .user-welcome p {
          color: var(--text-secondary);
        }

        .subscription-badge {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 8px 16px;
          border-radius: 100px;
          font-size: 0.85rem;
          font-weight: 500;
        }

        .subscription-badge .dot {
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: var(--text-muted);
        }

        .subscription-badge .renewal {
          color: var(--text-muted);
        }

        .dash-grid {
          display: grid;
          grid-template-columns: 1fr 400px;
          gap: 32px;
        }

        .dash-column {
          display: flex;
          flex-direction: column;
          gap: 32px;
        }

        .card-header {
          display: flex;
          gap: 16px;
          margin-bottom: 24px;
        }

        .icon-box {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .card-header h3 {
          font-size: 1.25rem;
        }

        .card-header p {
          font-size: 0.85rem;
          color: var(--text-muted);
        }

        /* Score Manager */
        .score-manager {
          padding: 32px;
        }

        .score-form {
          margin-bottom: 32px;
        }

        .input-row {
          display: flex;
          gap: 12px;
        }

        .input-row input {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border-glass);
          padding: 12px;
          border-radius: 12px;
          color: white;
          outline: none;
        }

        .input-row input[type="number"] { flex: 1; }
        .input-row input[type="date"] { flex: 1.5; }

        .btn-icon {
          padding: 0 20px;
        }

        .score-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 32px;
        }

        .score-item {
          display: flex;
          align-items: center;
          gap: 20px;
          padding: 16px;
          background: rgba(255, 255, 255, 0.02);
          border-radius: 16px;
          border: 1px solid transparent;
          transition: all 0.2s ease;
        }

        .score-item:hover {
          background: rgba(255, 255, 255, 0.04);
          border-color: var(--border-glass);
        }

        .score-val {
          width: 48px;
          height: 48px;
          background: rgba(255, 255, 255, 0.03);
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: var(--font-primary);
          font-size: 1.5rem;
          font-weight: 700;
          border-radius: 12px;
          border: 1px solid var(--border-glass);
        }

        .score-details {
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .score-date {
          font-weight: 600;
          font-size: 0.95rem;
        }

        .score-label {
          font-size: 0.75rem;
          color: var(--text-muted);
          text-transform: uppercase;
        }

        .score-action {
          background: transparent;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          padding: 8px;
          border-radius: 8px;
          transition: all 0.2s ease;
        }

        .score-action:hover {
          background: rgba(255, 255, 255, 0.05);
          color: white;
        }

        .avg-box {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 24px;
          border-top: 1px solid var(--border-glass);
        }

        .avg-label {
          font-weight: 600;
          color: var(--text-secondary);
        }

        .avg-value {
          font-size: 2rem;
          font-weight: 800;
          font-family: var(--font-primary);
          color: var(--primary-violet);
        }

        /* Draw Participation */
        .draw-participation {
          padding: 32px;
        }

        .draw-status {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .jackpot-info span {
          font-size: 0.85rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .jackpot-value {
          font-family: var(--font-primary);
          font-size: 1.75rem;
          font-weight: 700;
          color: var(--accent-gold);
        }

        .participation-status {
          text-align: right;
        }

        .status-indicator {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-weight: 600;
          font-size: 0.9rem;
          color: var(--secondary-emerald);
          margin-bottom: 4px;
        }

        .pulse {
          width: 8px;
          height: 8px;
          background: var(--secondary-emerald);
          border-radius: 50%;
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7); }
          70% { box-shadow: 0 0 0 10px rgba(16, 185, 129, 0); }
          100% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
        }

        .participation-status p {
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        /* Charity Card */
        .charity-card {
          overflow: hidden;
        }

        .charity-placeholder {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(139, 92, 246, 0.2) 100%);
        }

        .charity-image-wrapper {
          position: relative;
          height: 180px;
        }

        .charity-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to bottom, transparent 0%, var(--bg-obsidian) 100%);
        }

        .charity-badge {
          position: absolute;
          top: 16px;
          right: 16px;
          background: rgba(0, 0, 0, 0.5);
          backdrop-filter: blur(8px);
          padding: 6px 14px;
          border-radius: 100px;
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.75rem;
          font-weight: 600;
          border: 1px solid rgba(255,255,255,0.1);
        }

        .charity-content {
          padding: 24px;
        }

        .charity-content h3 {
          margin-bottom: 8px;
        }

        .charity-content p {
          font-size: 0.9rem;
          color: var(--text-secondary);
          margin-bottom: 24px;
          line-height: 1.5;
        }

        .contribution-meta {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
          margin-bottom: 24px;
          padding-bottom: 24px;
          border-bottom: 1px solid var(--border-glass);
        }

        .meta-item {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .meta-item .label {
          font-size: 0.7rem;
          color: var(--text-muted);
          text-transform: uppercase;
        }

        .meta-item .value {
          font-weight: 700;
          font-size: 1.1rem;
        }

        /* Winnings Card */
        .winnings-card {
          padding: 32px;
        }

        .winnings-stats {
          display: flex;
          flex-direction: column;
          gap: 16px;
          margin-bottom: 24px;
        }

        .winning-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .winning-row .label {
          color: var(--text-secondary);
        }

        .winning-row .value {
          font-weight: 700;
          font-size: 1.25rem;
        }

        .status-pill {
          padding: 4px 12px;
          border-radius: 100px;
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
        }

        .status-pill.pending {
          background: rgba(251, 191, 36, 0.1);
          color: var(--accent-gold);
        }

        .status-pill.paid {
          background: rgba(16, 185, 129, 0.1);
          color: var(--secondary-emerald);
        }

        .proof-upload {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          padding: 16px;
          background: rgba(251, 191, 36, 0.03);
          border-color: rgba(251, 191, 36, 0.2);
        }

        .proof-upload p {
          font-size: 0.85rem;
          font-weight: 600;
          margin-bottom: 4px;
        }

        .upload-link {
          background: transparent;
          border: none;
          color: var(--accent-gold);
          font-size: 0.8rem;
          font-weight: 700;
          cursor: pointer;
          padding: 0;
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .upload-link:hover {
          text-decoration: underline;
        }

        .text-emerald { color: var(--secondary-emerald); }
        .text-gold { color: var(--accent-gold); }
        .full-width { width: 100%; justify-content: center; }

        @media (max-width: 1024px) {
          .dash-grid { grid-template-columns: 1fr; }
          .dash-column:last-child { order: -1; }
        }
      `}</style>
    </div>
  );
}
