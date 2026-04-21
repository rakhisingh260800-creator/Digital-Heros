"use client";

import Link from "next/link";
import { Trophy, Globe, Mail, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer-premium">
      <div className="container footer-content">
        <div className="footer-brand">
          <div className="logo-group">
            <div className="logo-icon-small grad-violet">
              <Trophy size={16} color="white" />
            </div>
            <span className="logo-text-nav">Digital Heroes</span>
          </div>
          <p className="footer-desc">Where performance meets purpose. Supporting communities through sport and technology.</p>
          <div className="footer-socials">
            <Link href="#" className="social-link"><Globe size={18} /></Link>
            <Link href="#" className="social-link"><Mail size={18} /></Link>
          </div>
        </div>

        <div className="footer-links-grid">
          <div className="link-column">
            <h4>Platform</h4>
            <Link href="/draws" className="footer-link">Monthly Draws</Link>
            <Link href="/charities" className="footer-link">Charity Directory</Link>
            <Link href="/signup" className="footer-link">Pricing Plans</Link>
          </div>
          <div className="link-column">
            <h4>Support</h4>
            <Link href="#" className="footer-link">Help Center</Link>
            <Link href="#" className="footer-link">Terms of Service</Link>
            <Link href="#" className="footer-link">Privacy Policy</Link>
          </div>
          <div className="link-column">
            <h4>Company</h4>
            <Link href="#" className="footer-link">Our Impact</Link>
            <Link href="#" className="footer-link">Partnerships</Link>
            <Link href="#" className="footer-link">Contact Us</Link>
          </div>
        </div>
      </div>
      
      <div className="container footer-bottom">
        <p>&copy; 2026 Digital Heroes. All rights reserved.</p>
        <div className="footer-credit">
          Made with <Heart size={12} fill="#EF4444" color="#EF4444" /> for the community.
        </div>
      </div>
    </footer>
  );
}
