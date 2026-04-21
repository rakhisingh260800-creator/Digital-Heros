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
    // Fetch Members
    const { data: userData } = await supabase.from('profiles').select('*');
    if (userData) {
      setMembers(userData);
      setStats(prev => ({
        ...prev,
        activeSubscribers: userData.length,
        totalRevenue: userData.length * 20 
      }));
    }

    // Fetch Charities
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
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="admin-layout">
      {/* Modals */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="admin-modal glass-panel"
              onClick={e => e.stopPropagation()}
            >
              {modalType === 'charity' && (
                <form onSubmit={handleAddCharity} className="admin-form">
                  <h3>Add New Charity</h3>
                  <div className="form-group">
                    <label>Name</label>
                    <input 
                      type="text" 
                      required 
                      placeholder="e.g. Green Fairways Foundation"
                      value={newCharity.name}
                      onChange={e => setNewCharity({...newCharity, name: e.target.value})}
                    />
                  </div>
                  <div className="form-group">
                    <label>Description</label>
                    <textarea 
                      required 
                      placeholder="Describe the charity's mission..."
                      value={newCharity.description}
                      onChange={e => setNewCharity({...newCharity, description: e.target.value})}
                    ></textarea>
                  </div>
                  <div className="form-group">
                    <label>Image URL</label>
                    <input 
                      type="url" 
                      placeholder="https://..."
                      value={newCharity.image_url}
                      onChange={e => setNewCharity({...newCharity, image_url: e.target.value})}
                    />
                  </div>
                  <div className="modal-actions">
                    <button type="button" onClick={() => setIsModalOpen(false)}>Cancel</button>
                    <button type="submit" className="btn-primary">Create Charity</button>
                  </div>
                </form>
              )}

              {modalType === 'draw' && (
                <div className="admin-form">
                  <h3>Schedule Monthly Draw</h3>
                  <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>
                    This will initialize a new draw event for the platform.
                  </p>
                  <div className="form-group">
                    <label>Jackpot Initial Amount (£)</label>
                    <input type="number" defaultValue="50000" />
                  </div>
                  <div className="form-group">
                    <label>Draw Date</label>
                    <input type="date" defaultValue={new Date().toISOString().split('T')[0]} />
                  </div>
                  <div className="modal-actions">
                    <button type="button" onClick={() => setIsModalOpen(false)}>Cancel</button>
                    <button className="btn-primary" onClick={handleTriggerDraw}>Initialize Draw</button>
                  </div>
                </div>
              )}

              {modalType === 'member' && (
                <div className="admin-form">
                  <h3>Add New Member</h3>
                  <div className="form-group">
                    <label>Email Address</label>
                    <input type="email" placeholder="hero@email.com" />
                  </div>
                  <div className="form-group">
                    <label>Initial Role</label>
                    <select style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-glass)', borderRadius: '12px', padding: '12px', color: 'white' }}>
                      <option value="user">Standard Hero (User)</option>
                      <option value="admin">System Admin</option>
                    </select>
                  </div>
                  <div className="modal-actions">
                    <button type="button" onClick={() => setIsModalOpen(false)}>Cancel</button>
                    <button className="btn-primary" onClick={() => setIsModalOpen(false)}>Add Member</button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className="admin-sidebar glass-panel">
        <div className="admin-brand">
          <div className="logo-icon-small grad-violet">
            <ShieldCheck size={18} color="white" />
          </div>
          <span>Hero Control</span>
        </div>

        <nav className="admin-nav">
          <button 
            className={`admin-nav-item ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            <TrendingUp size={20} /> Overview
          </button>
          <button 
            className={`admin-nav-item ${activeTab === 'members' ? 'active' : ''}`}
            onClick={() => setActiveTab('members')}
          >
            <Users size={20} /> Members
          </button>
          <button 
            className={`admin-nav-item ${activeTab === 'draws' ? 'active' : ''}`}
            onClick={() => setActiveTab('draws')}
          >
            <Trophy size={20} /> Draw Engine
          </button>
          <button 
            className={`admin-nav-item ${activeTab === 'charities' ? 'active' : ''}`}
            onClick={() => setActiveTab('charities')}
          >
            <Heart size={20} /> Charities
          </button>
        </nav>

        <div className="admin-footer">
          <div className="admin-user-info">
            <div className="admin-avatar grad-blue">
              {profile?.full_name?.charAt(0)}
            </div>
            <div className="admin-user-text">
              <p className="admin-name">{profile?.full_name}</p>
              <p className="admin-role">System Admin</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="admin-main">
        <header className="admin-header">
          <div className="header-left">
            <h1>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h1>
            <p>Managing Digital Heroes Platform</p>
          </div>
          <div className="header-actions">
            <button className="btn-secondary icon-btn"><Search size={18} /></button>
            <button className="btn-secondary icon-btn"><Settings size={18} /></button>
            <button 
              className="btn-primary mini-btn"
              onClick={() => {
                setEditingId(null);
                setNewCharity({ name: '', description: '', image_url: '' });
                setModalType(activeTab === 'charities' ? 'charity' : activeTab === 'members' ? 'member' : 'draw');
                setIsModalOpen(true);
              }}
            >
              <Plus size={18} /> New {activeTab === 'charities' ? 'Charity' : activeTab === 'members' ? 'Member' : 'Draw'}
            </button>
          </div>
        </header>

        <AnimatePresence mode="wait">
          {activeTab === 'overview' && (
            <motion.div 
              key="overview"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="admin-content"
            >
              <div className="stats-row">
                <div className="admin-stat-card glass-panel">
                  <div className="stat-icon bg-violet-soft"><DollarSign size={24} /></div>
                  <div className="stat-data">
                    <p className="stat-label">Total Revenue</p>
                    <p className="stat-value">£{stats.totalRevenue.toLocaleString()}</p>
                  </div>
                </div>
                <div className="admin-stat-card glass-panel">
                  <div className="stat-icon bg-blue-soft"><Users size={24} /></div>
                  <div className="stat-data">
                    <p className="stat-label">Active Heroes</p>
                    <p className="stat-value">{stats.activeSubscribers}</p>
                  </div>
                </div>
                <div className="admin-stat-card glass-panel">
                  <div className="stat-icon bg-emerald-soft"><Heart size={24} /></div>
                  <div className="stat-data">
                    <p className="stat-label">Charity Impact</p>
                    <p className="stat-value">£{(stats.totalRevenue * 0.1).toFixed(2)}</p>
                  </div>
                </div>
              </div>

              <div className="admin-grid">
                <section className="glass-panel activity-section">
                  <div className="section-header">
                    <h3>Recent Activity</h3>
                    <button className="text-btn">View All</button>
                  </div>
                  <div className="activity-list">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="activity-item">
                        <div className="activity-dot grad-violet"></div>
                        <div className="activity-info">
                          <p className="activity-text">New score entry verified for <strong>Hero #120{i}</strong></p>
                          <p className="activity-time">2 hours ago</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="glass-panel quick-actions">
                  <h3>Quick Actions</h3>
                  <div className="action-grid">
                    <button className="action-btn grad-violet" onClick={() => { setModalType('draw'); setIsModalOpen(true); }}>
                      <Trophy size={20} /> Trigger Draw
                    </button>
                    <button className="action-btn grad-blue" onClick={() => { setModalType('charity'); setIsModalOpen(true); }}>
                      <Plus size={20} /> Add Charity
                    </button>
                    <button className="action-btn grad-text">
                      <Search size={20} /> Find Member
                    </button>
                  </div>
                </section>
              </div>
            </motion.div>
          )}

          {activeTab === 'members' && (
            <motion.div 
              key="members"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="admin-content"
            >
              <div className="table-container glass-panel">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Member</th>
                      <th>Role</th>
                      <th>Status</th>
                      <th>Joined</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {members.map(member => (
                      <tr key={member.id}>
                        <td>
                          <div className="cell-member">
                            <div className="avatar-small grad-blue">{member.full_name?.charAt(0)}</div>
                            <div>
                              <p className="name-cell">{member.full_name}</p>
                              <p className="email-cell">{member.email}</p>
                            </div>
                          </div>
                        </td>
                        <td><span className={`badge-role ${member.role}`}>{member.role}</span></td>
                        <td><span className="status-indicator active"></span> Active</td>
                        <td>{new Date(member.created_at).toLocaleDateString()}</td>
                        <td className="actions-cell">
                          <button className="icon-btn-small" onClick={() => {
                            if (confirm("Delete user account?")) {
                              supabase.from('profiles').delete().eq('id', member.id).then(() => fetchAdminData());
                            }
                          }}>
                            <MoreVertical size={16} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {activeTab === 'charities' && (
            <motion.div 
              key="charities"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="admin-content"
            >
              <div className="admin-grid-simple">
                {charities.map(charity => (
                  <div key={charity.id} className="glass-panel charity-admin-card">
                    <div className="charity-admin-info">
                      <h3>{charity.name}</h3>
                      <p>{charity.description}</p>
                    </div>
                    <div className="charity-admin-actions">
                      <button className="text-btn" onClick={() => openEditModal(charity)}>Edit</button>
                      <button className="text-btn-danger" onClick={() => handleDeleteCharity(charity.id)}>Remove</button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'draws' && (
            <motion.div 
              key="draws"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="admin-content"
            >
              <div className="table-container glass-panel">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Draw ID</th>
                      <th>Date</th>
                      <th>Total Pool</th>
                      <th>Status</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td colSpan={5} style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
                        No draws have been executed yet. Click "New Draw" to schedule.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <style jsx>{`
        .admin-layout {
          display: flex;
          min-height: 100vh;
          background: #050506;
          padding: 32px;
          gap: 32px;
        }

        .admin-sidebar {
          width: 280px;
          display: flex;
          flex-direction: column;
          padding: 32px 16px;
          border-radius: 24px;
        }

        .admin-brand {
          display: flex;
          align-items: center;
          gap: 12px;
          font-weight: 800;
          font-size: 1.2rem;
          margin-bottom: 48px;
          padding: 0 16px;
        }

        .admin-nav {
          display: flex;
          flex-direction: column;
          gap: 8px;
          flex: 1;
        }

        .admin-nav-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 16px;
          border-radius: 12px;
          color: var(--text-secondary);
          transition: all 0.2s;
          background: transparent;
          border: none;
          width: 100%;
          cursor: pointer;
          font-weight: 500;
        }

        .admin-nav-item:hover {
          color: white;
          background: rgba(255, 255, 255, 0.05);
        }

        .admin-nav-item.active {
          color: white;
          background: var(--primary-violet);
        }

        .admin-footer {
          padding: 16px;
          border-top: 1px solid var(--border-glass);
          margin-top: 24px;
        }

        .admin-user-info {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .admin-avatar {
          width: 40px;
          height: 40px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
        }

        .admin-name { font-size: 0.9rem; font-weight: 700; }
        .admin-role { font-size: 0.75rem; color: var(--text-muted); }

        .admin-main { flex: 1; display: flex; flex-direction: column; gap: 32px; }

        .admin-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .admin-header h1 { font-size: 2.25rem; margin-bottom: 4px; }
        .admin-header p { color: var(--text-muted); }

        .header-actions { display: flex; gap: 12px; }

        .icon-btn {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .stats-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }

        .admin-stat-card {
          padding: 24px;
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .stat-icon {
          width: 56px;
          height: 56px;
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .bg-violet-soft { background: rgba(139, 92, 246, 0.1); color: var(--primary-violet); }
        .bg-blue-soft { background: rgba(59, 130, 246, 0.1); color: #3B82F6; }
        .bg-emerald-soft { background: rgba(16, 185, 129, 0.1); color: var(--secondary-emerald); }

        .stat-label { font-size: 0.85rem; color: var(--text-muted); margin-bottom: 4px; }
        .stat-value { font-size: 1.75rem; font-weight: 800; }

        .admin-grid { display: grid; grid-template-columns: 1fr 340px; gap: 24px; }

        .activity-section { padding: 24px; }
        .section-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; }
        .activity-list { display: flex; flex-direction: column; gap: 20px; }
        .activity-item { display: flex; gap: 16px; }
        .activity-dot { width: 8px; height: 8px; border-radius: 50%; margin-top: 6px; }
        .activity-text { font-size: 0.95rem; margin-bottom: 4px; }
        .activity-time { font-size: 0.8rem; color: var(--text-muted); }

        .quick-actions { padding: 24px; }
        .action-grid { display: flex; flex-direction: column; gap: 12px; margin-top: 20px; }
        .action-btn {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 16px;
          border-radius: 16px;
          border: none;
          color: white;
          font-weight: 600;
          cursor: pointer;
          transition: transform 0.2s;
        }
        .action-btn:hover { transform: translateY(-2px); }

        .table-container { overflow: hidden; }
        .table-header { padding: 24px; border-bottom: 1px solid var(--border-glass); }
        .table-filters { display: flex; gap: 8px; }
        .filter-chip {
          padding: 6px 16px;
          border-radius: 100px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border-glass);
          color: var(--text-muted);
          font-size: 0.85rem;
          cursor: pointer;
        }
        .filter-chip.active { background: var(--primary-violet); color: white; border-color: var(--primary-violet); }

        .admin-table { width: 100%; border-collapse: collapse; text-align: left; }
        .admin-table th { padding: 16px 24px; font-size: 0.8rem; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.05em; }
        .admin-table td { padding: 16px 24px; border-top: 1px solid var(--border-glass); font-size: 0.95rem; }

        .cell-member { display: flex; align-items: center; gap: 12px; }
        .avatar-small { width: 36px; height: 36px; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 0.8rem; }
        .name-cell { font-weight: 600; }
        .email-cell { font-size: 0.8rem; color: var(--text-muted); }

        .badge-role { padding: 2px 8px; border-radius: 4px; font-size: 0.7rem; font-weight: 800; text-transform: uppercase; }
        .badge-role.admin { background: rgba(139, 92, 246, 0.1); color: var(--primary-violet); }
        .badge-role.user { background: rgba(59, 130, 246, 0.1); color: #3B82F6; }

        .status-indicator { width: 8px; height: 8px; border-radius: 50%; display: inline-block; background: #10B981; margin-right: 8px; }

        .btn-primary.mini-btn { padding: 8px 16px; font-size: 0.85rem; }

        /* Modals & Forms */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.8);
          backdrop-filter: blur(8px);
          z-index: 2000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }

        .admin-modal {
          width: 100%;
          max-width: 500px;
          padding: 40px;
          border-radius: 24px;
        }

        .admin-form h3 {
          font-size: 1.5rem;
          margin-bottom: 24px;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-bottom: 20px;
        }

        .form-group label {
          font-size: 0.85rem;
          color: var(--text-muted);
          font-weight: 600;
        }

        .form-group input, .form-group textarea {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border-glass);
          border-radius: 12px;
          padding: 12px 16px;
          color: white;
          font-family: inherit;
        }

        .form-group textarea {
          height: 120px;
          resize: none;
        }

        .modal-actions {
          display: flex;
          justify-content: flex-end;
          gap: 12px;
          margin-top: 32px;
        }

        .modal-actions button[type="button"] {
          background: transparent;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          font-weight: 600;
        }

        .admin-grid-simple {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 24px;
        }

        .charity-admin-card {
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .charity-admin-info h3 { margin-bottom: 8px; }
        .charity-admin-info p { 
          font-size: 0.9rem; 
          color: var(--text-muted);
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .charity-admin-actions {
          display: flex;
          gap: 16px;
          margin-top: auto;
          border-top: 1px solid var(--border-glass);
          padding-top: 16px;
        }

        .text-btn {
          background: rgba(139, 92, 246, 0.1);
          border: 1px solid rgba(139, 92, 246, 0.2);
          color: var(--primary-violet);
          padding: 6px 16px;
          border-radius: 100px;
          font-size: 0.8rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }

        .text-btn:hover {
          background: var(--primary-violet);
          color: white;
          transform: translateY(-1px);
        }

        .text-btn-danger {
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.2);
          color: #EF4444;
          padding: 6px 16px;
          border-radius: 100px;
          font-size: 0.8rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }

        .text-btn-danger:hover {
          background: #EF4444;
          color: white;
          transform: translateY(-1px);
        }

        .admin-loading { height: 100vh; display: flex; align-items: center; justify-content: center; }

        @media (max-width: 1200px) {
          .admin-sidebar { display: none; }
          .stats-row { grid-template-columns: 1fr; }
          .admin-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}
