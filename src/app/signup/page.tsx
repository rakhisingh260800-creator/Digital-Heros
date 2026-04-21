"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy, Heart, Check, ChevronRight, ChevronLeft, CreditCard } from "lucide-react";
import { charities } from "@/data/charities";

import { supabase } from "@/lib/supabase";

export default function SignupPage() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    fullName: "",
    charityId: "",
    plan: "monthly",
    charityPercent: 10
  });

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  return (
    <div className="signup-page">
      <div className="auth-container">
        <Link href="/" className="auth-logo">
          <div className="logo-icon-small grad-violet">
            <Trophy size={18} color="white" />
          </div>
          <span className="logo-text-nav">Digital Heroes</span>
        </Link>

        <div className="auth-card glass-panel">
          <div className="step-indicator">
            {[1, 2, 3].map(i => (
              <div key={i} className={`step-dot ${step >= i ? 'active' : ''} ${step > i ? 'completed' : ''}`}>
                {step > i ? <Check size={12} /> : i}
              </div>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="step-content"
              >
                <h2>Create your identity</h2>
                <div className="input-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    placeholder="Test User"
                    value={formData.fullName}
                    onChange={e => setFormData({ ...formData, fullName: e.target.value })}
                  />
                </div>
                <div className="input-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    placeholder="text@email.com"
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
                <div className="input-group">
                  <label>Password</label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={e => setFormData({ ...formData, password: e.target.value })}
                  />
                </div>
                <button className="btn-primary full-width" onClick={nextStep}>
                  Continue <ChevronRight size={18} />
                </button>
                <p className="auth-footer">
                  Already a hero? <Link href="/login">Login</Link>
                </p>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="step-content"
              >
                <h2>Select your cause</h2>
                <p className="step-desc">A portion of your subscription goes directly to the charity you choose below.</p>
                <div className="charity-grid">
                  {charities.map(charity => (
                    <div
                      key={charity.id}
                      className={`charity-option glass-panel ${formData.charityId === charity.id ? 'selected' : ''}`}
                      onClick={() => setFormData({ ...formData, charityId: charity.id })}
                    >
                      <div className="charity-check">
                        <Check size={14} />
                      </div>
                      <h3>{charity.name}</h3>
                      <p>{charity.description}</p>
                    </div>
                  ))}
                </div>
                <div className="step-actions">
                  <button className="btn-secondary" onClick={prevStep}>
                    <ChevronLeft size={18} /> Back
                  </button>
                  <button
                    className="btn-primary"
                    disabled={!formData.charityId}
                    onClick={nextStep}
                  >
                    Continue <ChevronRight size={18} />
                  </button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="step-content"
              >
                <h2>Choose your plan</h2>
                <p className="step-desc">Unlock premium tracking and entry to all monthly draws.</p>
                <div className="plan-toggle glass-panel">
                  <div
                    className={`plan-tab ${formData.plan === 'monthly' ? 'active' : ''}`}
                    onClick={() => setFormData({ ...formData, plan: 'monthly' })}
                  >
                    Monthly
                  </div>
                  <div
                    className={`plan-tab ${formData.plan === 'yearly' ? 'active' : ''}`}
                    onClick={() => setFormData({ ...formData, plan: 'yearly' })}
                  >
                    Yearly (Save 20%)
                  </div>
                </div>

                <div className="plan-details glass-panel">
                  <div className="plan-price">
                    <span className="currency">£</span>
                    <span className="amount">{formData.plan === 'monthly' ? '14.99' : '149.99'}</span>
                    <span className="period">/{formData.plan === 'monthly' ? 'mo' : 'yr'}</span>
                  </div>
                  <ul className="plan-features">
                    <li><Check size={16} className="text-emerald" /> Automatic Draw Entry</li>
                    <li><Check size={16} className="text-emerald" /> Rolling 5-Score Tracking</li>
                    <li><Check size={16} className="text-emerald" /> Winner Protection</li>
                    <li><Check size={16} className="text-emerald" /> {formData.charityPercent}% Minimum Donation</li>
                  </ul>
                </div>

                <div className="contribution-slider glass-panel">
                  <div className="slider-header">
                    <span>Charity Contribution</span>
                    <span className="percent">{formData.charityPercent}%</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="50"
                    step="5"
                    value={formData.charityPercent}
                    onChange={e => setFormData({ ...formData, charityPercent: parseInt(e.target.value) })}
                  />
                  <p>Min 10% required. You can increase this anytime.</p>
                </div>

                <div className="step-actions">
                  <button className="btn-secondary" onClick={prevStep} disabled={loading}>
                    <ChevronLeft size={18} /> Back
                  </button>
                  <button
                    className="btn-primary"
                    disabled={loading}
                    onClick={async () => {
                      setLoading(true);
                      const { data, error } = await supabase.auth.signUp({
                        email: formData.email,
                        password: formData.password,
                        options: {
                          data: { full_name: formData.fullName }
                        }
                      });

                      if (error) {
                        alert(error.message);
                        setLoading(false);
                      } else {
                        // Profile creation is usually handled by triggers, but let's do it manually for safety
                        const { error: profileError } = await supabase
                          .from('profiles')
                          .insert({
                            id: data.user?.id,
                            full_name: formData.fullName,
                            charity_id: formData.charityId,
                            charity_percent: formData.charityPercent,
                            subscription_status: 'active'
                          });
                        
                        if (profileError) console.error(profileError);
                        window.location.href = '/dashboard';
                      }
                    }}
                  >
                    {loading ? 'Creating Identity...' : 'Complete Registration'} <ChevronRight size={18} />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <style jsx>{`
        .signup-page {
          min-height: 100vh;
          background: var(--bg-obsidian);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px 20px;
        }

        .auth-container {
          width: 100%;
          max-width: 600px;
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
          position: relative;
          overflow: hidden;
        }

        .step-indicator {
          display: flex;
          justify-content: center;
          gap: 40px;
          margin-bottom: 40px;
          position: relative;
        }

        .step-indicator::before {
          content: "";
          position: absolute;
          top: 15px;
          left: 50%;
          transform: translateX(-50%);
          width: 80px;
          height: 2px;
          background: var(--border-glass);
          z-index: 0;
        }

        .step-dot {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: var(--bg-card);
          border: 1px solid var(--border-glass);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 0.75rem;
          color: var(--text-muted);
          position: relative;
          z-index: 1;
          transition: all 0.3s ease;
        }

        .step-dot.active {
          border-color: var(--primary-violet);
          color: var(--primary-violet);
          box-shadow: 0 0 15px var(--primary-glow);
        }

        .step-dot.completed {
          background: var(--primary-violet);
          border-color: var(--primary-violet);
          color: white;
        }

        .step-content h2 {
          font-size: 2rem;
          margin-bottom: 8px;
          text-align: center;
        }

        .step-desc {
          color: var(--text-secondary);
          text-align: center;
          margin-bottom: 32px;
        }

        .input-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-bottom: 20px;
        }

        .input-group label {
          font-size: 0.9rem;
          font-weight: 500;
          color: var(--text-secondary);
        }

        input[type="text"],
        input[type="email"],
        input[type="password"] {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border-glass);
          padding: 14px;
          border-radius: 12px;
          color: white;
          font-family: var(--font-secondary);
          outline: none;
          transition: border-color 0.2s ease;
        }

        input:focus {
          border-color: var(--primary-violet);
        }

        .full-width {
          width: 100%;
          margin-top: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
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

        .charity-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 16px;
          max-height: 400px;
          overflow-y: auto;
          padding-right: 8px;
          margin-bottom: 32px;
        }

        .charity-option {
          padding: 20px;
          cursor: pointer;
          position: relative;
          text-align: left;
        }

        .charity-option.selected {
          border-color: var(--primary-violet);
          background: rgba(139, 92, 246, 0.05);
        }

        .charity-check {
          position: absolute;
          top: 12px;
          right: 12px;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          border: 1px solid var(--border-glass);
          display: flex;
          align-items: center;
          justify-content: center;
          color: transparent;
          transition: all 0.2s ease;
        }

        .charity-option.selected .charity-check {
          background: var(--primary-violet);
          border-color: var(--primary-violet);
          color: white;
        }

        .charity-option h3 {
          font-size: 1.1rem;
          margin-bottom: 4px;
        }

        .charity-option p {
          font-size: 0.85rem;
          color: var(--text-secondary);
          line-height: 1.4;
        }

        .step-actions {
          display: flex;
          gap: 16px;
        }

        .step-actions button {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }

        .plan-toggle {
          display: flex;
          padding: 6px;
          border-radius: 14px;
          margin-bottom: 24px;
        }

        .plan-tab {
          flex: 1;
          padding: 10px;
          text-align: center;
          border-radius: 10px;
          cursor: pointer;
          font-weight: 500;
          font-size: 0.9rem;
          transition: all 0.2s ease;
          color: var(--text-secondary);
        }

        .plan-tab.active {
          background: var(--primary-violet);
          color: white;
        }

        .plan-details {
          padding: 32px;
          text-align: center;
          margin-bottom: 24px;
        }

        .plan-price {
          margin-bottom: 24px;
        }

        .currency { font-size: 1.5rem; font-weight: 600; vertical-align: top; margin-top: 4px; display: inline-block; }
        .amount { font-size: 3.5rem; font-weight: 800; font-family: var(--font-primary); }
        .period { color: var(--text-muted); font-size: 1.1rem; }

        .plan-features {
          list-style: none;
          text-align: left;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .plan-features li {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 0.95rem;
        }

        .contribution-slider {
          padding: 24px;
          margin-bottom: 32px;
        }

        .slider-header {
          display: flex;
          justify-content: space-between;
          margin-bottom: 16px;
          font-weight: 600;
        }

        .slider-header .percent {
          color: var(--secondary-emerald);
        }

        input[type="range"] {
          width: 100%;
          accent-color: var(--primary-violet);
          margin-bottom: 12px;
        }

        .contribution-slider p {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        @media (max-width: 480px) {
          .auth-card { padding: 32px 24px; }
          .step-indicator { gap: 20px; }
        }
      `}</style>
    </div>
  );
}
