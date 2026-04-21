"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/context/AuthContext";
import { 
  Users, 
  Trophy, 
  Heart, 
  TrendingUp, 
  ShieldCheck, 
  Plus, 
  Search, 
  Settings,
  MoreVertical,
  ChevronRight,
  Filter,
  DollarSign
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type Tab = 'overview' | 'members' | 'draws' | 'charities';

export default function AdminDashboard() {
  const { user, profile, loading } = useAuth();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const [members, setMembers] = useState<any[]>([]);
  const [charities, setCharities] = useState<any[]>([]);
  const [stats, setStats] = useState({
    totalRevenue: 0,
    activeSubscribers: 0,
    totalImpact: 0,
    pendingScores: 0
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<'charity' | 'draw' | 'member'>('charity');
  const [newCharity, setNewCharity] = useState({ name: '', description: '', image_url: '' });
  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && (!user || profile?.role !== 'admin')) {
      router.push('/dashboard');
    }
  }, [user, profile, loading, router]);

  useEffect(() => {
    if (profile?.role === 'admin') {
      fetchAdminData();
    }
  }, [profile]);

  const fetchAdminData = async () => {
    const { data: userData } = await supabase.from('profiles').select('*');
    if (userData) {
      setMembers(userData);
      setStats(prev => ({
        ...prev,
        activeSubscribers: userData.length,
        totalRevenue: userData.length * 20 
      }));
    }

    const { data: charityData } = await supabase.from('charities').select('*');
    if (charityData) setCharities(charityData);
  };

  const handleAddCharity = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      const { error } = await supabase.from('charities').update(newCharity).eq('id', editingId);
      if (!error) {
        setIsModalOpen(false);
        setEditingId(null);
        fetchAdminData();
        setNewCharity({ name: '', description: '', image_url: '' });
      }
    } else {
      const { error } = await supabase.from('charities').insert([newCharity]);
      if (!error) {
        setIsModalOpen(false);
        fetchAdminData();
        setNewCharity({ name: '', description: '', image_url: '' });
      }
    }
  };

  const handleDeleteCharity = async (id: string) => {
    if (confirm("Are you sure you want to remove this charity?")) {
      const { error } = await supabase.from('charities').delete().eq('id', id);
      if (!error) fetchAdminData();
    }
  };

  const openEditModal = (charity: any) => {
    setNewCharity({ 
      name: charity.name, 
      description: charity.description, 
      image_url: charity.image_url || '' 
    });
    setEditingId(charity.id);
    setModalType('charity');
    setIsModalOpen(true);
  };

  const handleTriggerDraw = async () => {
    const { error } = await supabase.from('draws').insert([{
      status: 'upcoming',
      total_pool: stats.totalRevenue * 0.7,
      draw_date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
    }]);
    if (!error) {
      alert("New draw scheduled for next week!");
      setIsModalOpen(false);
    }
  };

  if (loading || !profile || profile.role !== 'admin') {
    return (
      <div className="admin-loading">
        <div className="spinner-center"></div>
      </div>
    );
  }

  return (
    <div className="admin-layout">
      <AnimatePresence>
        {isModalOpen && (
          <div className="modal-overlay" onClick={() => { setIsModalOpen(false); setEditingId(null); }}>
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="admin-modal glass-panel"
              onClick={e => e.stopPropagation()}
            >
              {modalType === 'charity' && (
                <form onSubmit={handleAddCharity} className="admin-form">
                  <h3>{editingId ? 'Edit Charity' : 'Add New Charity'}</h3>
                  <div className="form-group">
                    <label>Name</label>
                    <input type="text" required placeholder="e.g. Green Fairways Foundation" value={newCharity.name} onChange={e => setNewCharity({...newCharity, name: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label>Description</label>
                    <textarea required placeholder="Describe the charity..." value={newCharity.description} onChange={e => setNewCharity({...newCharity, description: e.target.value})}></textarea>
                  </div>
                  <div className="form-group">
                    <label>Image URL</label>
                    <input type="url" placeholder="https://..." value={newCharity.image_url} onChange={e => setNewCharity({...newCharity, image_url: e.target.value})} />
                  </div>
                  <div className="modal-actions">
                    <button type="button" onClick={() => { setIsModalOpen(false); setEditingId(null); }}>Cancel</button>
                    <button type="submit" className="btn-primary">{editingId ? 'Update' : 'Create'}</button>
                  </div>
                </form>
              )}

              {modalType === 'draw' && (
                <div className="admin-form">
                  <h3>Schedule Monthly Draw</h3>
                  <div className="form-group">
                    <label>Budget Pool (£)</label>
                    <input type="number" defaultValue="50000" />
                  </div>
                  <div className="modal-actions">
                    <button type="button" onClick={() => setIsModalOpen(false)}>Cancel</button>
                    <button className="btn-primary" onClick={handleTriggerDraw}>Initialize Draw</button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <aside className="admin-sidebar glass-panel">
        <div className="admin-brand">
          <ShieldCheck size={18} /> <span>Hero Control</span>
        </div>
        <nav className="admin-nav">
          <button className={`admin-nav-item ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => setActiveTab('overview')}><TrendingUp size={20} /> Overview</button>
          <button className={`admin-nav-item ${activeTab === 'members' ? 'active' : ''}`} onClick={() => setActiveTab('members')}><Users size={20} /> Members</button>
          <button className={`admin-nav-item ${activeTab === 'draws' ? 'active' : ''}`} onClick={() => setActiveTab('draws')}><Trophy size={20} /> Draw Engine</button>
          <button className={`admin-nav-item ${activeTab === 'charities' ? 'active' : ''}`} onClick={() => setActiveTab('charities')}><Heart size={20} /> Charities</button>
        </nav>
      </aside>

      <main className="admin-main">
        <header className="admin-header">
          <div>
            <h1>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h1>
            <p>Digital Heroes Control Desk</p>
          </div>
          <button className="btn-primary mini-btn" onClick={() => { setEditingId(null); setNewCharity({name:'', description:'', image_url:''}); setModalType(activeTab === 'charities' ? 'charity' : 'draw'); setIsModalOpen(true); }}>
            <Plus size={18} /> New {activeTab === 'charities' ? 'Charity' : 'Event'}
          </button>
        </header>

        <AnimatePresence mode="wait">
          {activeTab === 'overview' && (
            <motion.div key="overview" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="admin-content">
              <div className="stats-row">
                <div className="admin-stat-card glass-panel">
                  <DollarSign size={24} />
                  <div><p className="stat-label">Total Revenue</p><p className="stat-value">£{stats.totalRevenue}</p></div>
                </div>
                <div className="admin-stat-card glass-panel">
                  <Users size={24} />
                  <div><p className="stat-label">Active Heroes</p><p className="stat-value">{stats.activeSubscribers}</p></div>
                </div>
                <div className="admin-stat-card glass-panel">
                  <Heart size={24} />
                  <div><p className="stat-label">Impact</p><p className="stat-value">£{(stats.totalRevenue * 0.1).toFixed(2)}</p></div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'members' && (
            <motion.div key="members" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="admin-content">
              <div className="table-container glass-panel">
                <table className="admin-table">
                  <thead><tr><th>Hero</th><th>Role</th><th>Status</th><th>Joined</th><th></th></tr></thead>
                  <tbody>
                    {members.map(member => (
                      <tr key={member.id}>
                        <td>{member.full_name}<br/><span className="email-cell">{member.email}</span></td>
                        <td><span className={`badge-role ${member.role}`}>{member.role}</span></td>
                        <td>Active</td>
                        <td>{new Date(member.created_at).toLocaleDateString()}</td>
                        <td><button onClick={() => confirm("Delete account?") && handleDeleteCharity(member.id)}><MoreVertical size={16}/></button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {activeTab === 'charities' && (
            <motion.div key="charities" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="admin-content">
              <div className="admin-grid-simple">
                {charities.map(charity => (
                  <div key={charity.id} className="glass-panel charity-admin-card">
                    <h3>{charity.name}</h3>
                    <p>{charity.description}</p>
                    <div className="charity-admin-actions">
                      <button className="text-btn" onClick={() => openEditModal(charity)}>Edit</button>
                      <button className="text-btn-danger" onClick={() => handleDeleteCharity(charity.id)}>Remove</button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <style jsx>{`
        .admin-layout { display: flex; min-height: 100vh; background: #050506; padding: 32px; gap: 32px; color: white; font-family: 'Inter', sans-serif; }
        .admin-sidebar { width: 280px; padding: 32px 16px; border-radius: 24px; display: flex; flex-direction: column; gap: 48px; }
        .admin-brand { display: flex; align-items: center; gap: 12px; font-weight: 800; font-size: 1.2rem; }
        .admin-nav { display: flex; flex-direction: column; gap: 8px; }
        .admin-nav-item { display: flex; align-items: center; gap: 12px; padding: 12px 16px; border-radius: 12px; color: #888; background: transparent; border: none; width: 100%; cursor: pointer; text-align: left; }
        .admin-nav-item.active { color: white; background: #8B5CF6; }
        .admin-main { flex: 1; display: flex; flex-direction: column; gap: 32px; }
        .admin-header { display: flex; justify-content: space-between; align-items: center; }
        .stats-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
        .admin-stat-card { padding: 24px; display: flex; align-items: center; gap: 20px; }
        .stat-value { font-size: 1.75rem; font-weight: 800; }
        .table-container { overflow: hidden; }
        .admin-table { width: 100%; border-collapse: collapse; text-align: left; }
        .admin-table th, .admin-table td { padding: 16px 24px; border-bottom: 1px solid rgba(255,255,255,0.05); }
        .badge-role { padding: 4px 8px; border-radius: 4px; font-size: 0.75rem; font-weight: 700; text-transform: uppercase; }
        .badge-role.admin { background: rgba(139,92,246,0.2); color: #8B5CF6; }
        .modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.8); backdrop-filter: blur(8px); z-index: 2000; display: flex; align-items: center; justify-content: center; }
        .admin-modal { width: 100%; max-width: 500px; padding: 40px; border-radius: 24px; }
        .form-group { display: flex; flex-direction: column; gap: 8px; margin-bottom: 20px; }
        .form-group input, .form-group textarea { background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 12px; padding: 12px; color: white; }
        .modal-actions { display: flex; justify-content: flex-end; gap: 12px; margin-top: 32px; }
        .text-btn { background: rgba(139,92,246,0.1); color: #8B5CF6; padding: 6px 16px; border-radius: 100px; border: 1px solid rgba(139,92,246,0.2); cursor: pointer; }
        .text-btn-danger { background: rgba(239,68,68,0.1); color: #EF4444; padding: 6px 16px; border-radius: 100px; border: 1px solid rgba(239,68,68,0.2); cursor: pointer; }
        .admin-grid-simple { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 24px; }
        .charity-admin-card { padding: 24px; display: flex; flex-direction: column; gap: 16px; }
      `}</style>
    </div>
  );
}
