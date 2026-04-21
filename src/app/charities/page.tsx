"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, Heart, ExternalLink, Filter } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function CharitiesPage() {
  const [charities, setCharities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    fetchCharities();
  }, []);

  const fetchCharities = async () => {
    const { data, error } = await supabase
      .from('charities')
      .select('*')
      .order('name');
    
    if (!error) setCharities(data);
    setLoading(false);
  };

  const filteredCharities = charities.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase());
    if (filter === "featured") return matchesSearch && c.is_featured;
    return matchesSearch;
  });

  if (loading) return <div className="loading-container">Finding great causes...</div>;

  return (
    <div className="charities-page">
      <header className="page-header container">
        <h1 className="grad-text">Causes for Heroes</h1>
        <p>Explore the charities your subscriptions empower. Search by mission or impact.</p>
        
        <div className="search-filter-bar glass-panel">
          <div className="search-input">
            <Search size={20} className="text-muted" />
            <input 
              type="text" 
              placeholder="Search charities..." 
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <div className="filter-group">
            <button 
              className={filter === 'all' ? 'active' : ''} 
              onClick={() => setFilter('all')}
            >
              All
            </button>
            <button 
              className={filter === 'featured' ? 'active' : ''} 
              onClick={() => setFilter('featured')}
            >
              Featured
            </button>
          </div>
        </div>
      </header>

      <main className="container charity-grid">
        {filteredCharities.map(charity => (
          <div key={charity.id} className="charity-card-full glass-panel">
            <div className="charity-img">
              <Image 
                src={charity.image_url || 'https://images.unsplash.com/photo-1593113598332-cd288d649433'} 
                alt={charity.name}
                fill
                style={{ objectFit: 'cover' }}
              />
              {charity.is_featured && (
                <div className="featured-pill grad-violet">Featured</div>
              )}
            </div>
            <div className="charity-info">
              <div className="info-header">
                <h3>{charity.name}</h3>
                <a href={charity.website_url || '#'} target="_blank" rel="noopener noreferrer">
                  <ExternalLink size={16} />
                </a>
              </div>
              <p>{charity.description}</p>
              <div className="charity-actions">
                <Link href="/signup" className="btn-primary full-width">
                  Support with Selection <Heart size={16} />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </main>

      <style jsx>{`
        .loading-container {
          padding-top: 150px;
          text-align: center;
          color: var(--text-muted);
        }
        .charities-page {
          padding-top: 40px;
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
          max-width: 600px;
          margin: 0 auto 40px;
        }

        .search-filter-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 24px;
          max-width: 800px;
          margin: 0 auto;
          gap: 24px;
        }

        .search-input {
          display: flex;
          align-items: center;
          gap: 12px;
          flex: 1;
        }

        .search-input input {
          background: transparent;
          border: none;
          outline: none;
          color: white;
          width: 100%;
          font-size: 1rem;
        }

        .filter-group {
          display: flex;
          background: rgba(255, 255, 255, 0.03);
          padding: 4px;
          border-radius: 10px;
          gap: 4px;
        }

        .filter-group button {
          background: transparent;
          border: none;
          padding: 8px 20px;
          border-radius: 8px;
          color: var(--text-secondary);
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .filter-group button.active {
          background: var(--primary-violet);
          color: white;
        }

        .charity-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
          gap: 32px;
        }

        .charity-card-full {
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }

        .charity-img {
          position: relative;
          height: 240px;
        }

        .featured-pill {
          position: absolute;
          top: 16px;
          left: 16px;
          padding: 4px 12px;
          border-radius: 100px;
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
        }

        .charity-info {
          padding: 32px;
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .info-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 12px;
        }

        .info-header h3 {
          font-size: 1.5rem;
        }

        .info-header a {
          color: var(--text-muted);
          transition: color 0.2s ease;
        }

        .info-header a:hover { color: white; }

        .charity-info p {
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: 32px;
          flex: 1;
        }

        .full-width {
          width: 100%;
          justify-content: center;
          display: flex;
          align-items: center;
          gap: 12px;
        }

        @media (max-width: 768px) {
          .page-header h1 { font-size: 2.5rem; }
          .search-filter-bar { flex-direction: column; align-items: stretch; }
        }
      `}</style>
    </div>
  );
}
