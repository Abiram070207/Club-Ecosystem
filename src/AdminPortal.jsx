import { useState, useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Calendar, Users, LogOut, Plus, Activity, Zap, CheckCircle2, ChevronDown, Edit3, Trash2 } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAppContext } from './context/AppContext';

const AdminPortal = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const containerRef = useRef(null);

  const { events, addEvent, updateEvent } = useAppContext();
  
  const currentClubId = location.state?.currentClub || 'infinitus';
  const clubNameMap = {
    infinitus: 'Infinitus',
    artistleague: 'Artist League',
    uba: 'UBA',
    nss: 'NSS',
    nippon: 'Nippon',
    helios: 'Helios',
    steam: 'STEAM',
    wistem: 'Wistem'
  };
  const displayClubName = clubNameMap[currentClubId] || 'Infinitus';

  const adminEvents = events.filter(e => e.club === displayClubName);

  const [showIntro, setShowIntro] = useState(true);
  const [showEventModal, setShowEventModal] = useState(false);
  const [modalMode, setModalMode] = useState('create'); // 'create', 'edit'
  const [showManageModal, setShowManageModal] = useState(false);
  const [currentEvent, setCurrentEvent] = useState(null);
  const [activeTab, setActiveTab] = useState('details'); // 'details' or 'participants'
  const [filterMode, setFilterMode] = useState('all');

  const [showMembersModal, setShowMembersModal] = useState(false);
  const [editingMemberId, setEditingMemberId] = useState(null);
  const [editMemberForm, setEditMemberForm] = useState({});
  const [members, setMembers] = useState([
    { id: 1, name: 'Ram Kumar', rollNo: '21CS045', department: 'CSE', role: 'President' },
    { id: 2, name: 'Sam Wilson', rollNo: '21IT089', department: 'IT', role: 'Vice President' },
    { id: 3, name: 'Priya Sharma', rollNo: '21CS112', department: 'CSE', role: 'Overall Coordinator' },
    { id: 4, name: 'Rahul Dravid', rollNo: '22ME034', department: 'MECH', role: 'Member' },
    { id: 5, name: 'Anita Desai', rollNo: '23EC012', department: 'ECE', role: 'Member' },
    { id: 6, name: 'John Doe', rollNo: '22BM044', department: 'BME', role: 'Member' },
  ]);

  const handleEditMember = (m) => { setEditingMemberId(m.id); setEditMemberForm({ ...m }); };
  const handleSaveMember = () => { setMembers(members.map(m => m.id === editingMemberId ? editMemberForm : m)); setEditingMemberId(null); };
  const handleDeleteMember = (id) => { setMembers(members.filter(m => m.id !== id)); };
  const handleAddMember = () => {
    const newId = Date.now();
    const newMember = { id: newId, name: '', rollNo: '', department: '', role: 'Member' };
    setMembers([newMember, ...members]);
    setEditingMemberId(newId);
    setEditMemberForm(newMember);
  };

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    date: '',
    time: '',
    departments: '',
    years: '',
    status: 'Active'
  });

  useEffect(() => {
    const timer = setTimeout(() => setShowIntro(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });
  const heroScale = useTransform(scrollYProgress, [0, 0.3], [1, 0.95]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0.5]);

  const displayedEvents = filterMode === 'active'
    ? adminEvents.filter(e => e.status === 'Active')
    : adminEvents;

  const handleOpenCreate = () => {
    setModalMode('create');
    setFormData({ title: '', date: '', time: '', departments: '', years: '', status: 'Active' });
    setShowEventModal(true);
  };

  const handleSaveEvent = (e) => {
    e.preventDefault();
    if (!formData.title) return;

    if (modalMode === 'create') {
      addEvent({ ...formData, club: displayClubName });
    } else {
      updateEvent(currentEvent.id, { ...formData, club: displayClubName });
    }
    setShowEventModal(false);
    setShowManageModal(false);
  };

  const handleManageEvent = (event) => {
    setCurrentEvent(event);
    setFormData({
      title: event.title,
      date: event.date,
      time: event.time,
      departments: event.departments,
      years: event.years,
      status: event.status
    });
    setActiveTab('details');
    setModalMode('edit');
    setShowManageModal(true);
  };

  // Ensure scroll is visible
  useEffect(() => {
    if (showManageModal || showEventModal || showMembersModal) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'auto';
  }, [showManageModal, showEventModal, showMembersModal]);

  return (
    <>
      <AnimatePresence>
        {showIntro && (
          <motion.div className="intro-overlay" exit={{ opacity: 0 }} transition={{ duration: 0.6, delay: 0.5 }}>
            <motion.h1 initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1, transition: { duration: 0.8, ease: "easeOut" } }} exit={{ scale: 30, opacity: 0, transition: { duration: 1.2, ease: [0.7, 0, 0.3, 1] } }}>
              RIT Innovation Hub
            </motion.h1>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="admin-wrapper" ref={containerRef}>
        <nav className="glass-nav">
          <div className="nav-content">
            <div className="logo-container-nav">
              <img src="/assets/images/institute-logo.png" alt="RIT" onError={(e) => { e.target.style.display = 'none'; }} />
            </div>
            <div className="nav-actions">
              <span className="admin-badge">{displayClubName} Admin</span>
              <button className="logout-btn" onClick={() => navigate('/')}>
                <LogOut size={18} /> Logout
              </button>
            </div>
          </div>
        </nav>

        <motion.header className="admin-header" style={{ scale: heroScale, opacity: heroOpacity }}>
          <div className="header-inner">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <h1>COMMAND CENTRE</h1>
              <p>Manage your club's entire ecosystem from one intuitive dashboard</p>
            </motion.div>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="create-btn" onClick={() => setShowMembersModal(true)} style={{ background: '#fff', color: '#000', outline: '1px solid rgba(0,0,0,0.1)', boxShadow: 'none' }}>
                <Users size={20} /> View Members
              </motion.button>
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="create-btn" onClick={handleOpenCreate}>
                <Plus size={20} /> Create Event
              </motion.button>
            </div>
          </div>
        </motion.header>

        <div className="dashboard-content">
          <div className="stats-grid">
            <motion.div
              initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
              className="stat-card glass-panel clickable-stat"
              onClick={() => setFilterMode(filterMode === 'active' ? 'all' : 'active')}
            >
              <div className="stat-icon"><Activity /></div>
              <div className="stat-info">
                <h3>Active Events {filterMode === 'active' && '(Filtered)'}</h3>
                <p className="stat-value">{adminEvents.filter(e => e.status === 'Active').length}</p>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="stat-card glass-panel">
              <div className="stat-icon" style={{ background: 'rgba(0, 0, 0, 0.05)', color: '#000' }}><Users /></div>
              <div className="stat-info">
                <h3>Total Registrations</h3>
                <p className="stat-value">{adminEvents.reduce((acc, e) => acc + (e.participants?.length || 0), 0)}</p>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.3 }} className="stat-card glass-panel">
              <div className="stat-icon" style={{ background: 'rgba(0, 0, 0, 0.05)', color: '#000' }}><Zap /></div>
              <div className="stat-info">
                <h3>Engagement Rating</h3>
                <p className="stat-value">94%</p>
              </div>
            </motion.div>
          </div>

          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }} className="events-section panel">
            <div className="panel-header">
              <h2>Your Events</h2>
              <button className="filter-btn" onClick={() => setFilterMode('all')}>Reset Filter</button>
            </div>

            <div className="event-list">
              <AnimatePresence>
                {displayedEvents.map((event, i) => (
                  <motion.div
                    key={event.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4, delay: i * 0.05 }} className="list-item"
                  >
                    <div className="item-main">
                      <h4>{event.title}</h4>
                      <span className="item-date"><Calendar size={14} /> {event.date} at {event.time}</span>
                    </div>
                    <div className="item-stats">
                      <span className="participants"><Users size={16} /> {event.participants.length} registered</span>
                      <span className={`status-badge ${event.status.toLowerCase()}`}>
                        {event.status === 'Active' && <CheckCircle2 size={14} />} {event.status}
                      </span>
                      <button className="manage-btn" onClick={() => handleManageEvent(event)}>Manage</button>
                    </div>
                  </motion.div>
                ))}
                {displayedEvents.length === 0 && (
                  <p className="empty-state">No events available.</p>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        {/* Modal for Creating Event */}
        <AnimatePresence>
          {showEventModal && (
            <motion.div className="modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowEventModal(false)}>
              <motion.div className="glass-modal" initial={{ scale: 0.9, y: 40 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 40 }} onClick={e => e.stopPropagation()}>
                <h2>Publish New Event</h2>
                <form onSubmit={handleSaveEvent} className="dynamic-form">
                  <div className="form-row">
                    <div className="form-group full">
                      <label>Event Title</label>
                      <input type="text" placeholder="e.g. AI Hackathon" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Date</label>
                      <input type="date" value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} required />
                    </div>
                    <div className="form-group">
                      <label>Time</label>
                      <input type="time" value={formData.time} onChange={(e) => setFormData({ ...formData, time: e.target.value })} required />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Allowed Departments</label>
                      <input type="text" placeholder="e.g. CSE, IT, All" value={formData.departments} onChange={(e) => setFormData({ ...formData, departments: e.target.value })} required />
                    </div>
                    <div className="form-group">
                      <label>Allowed Years</label>
                      <input type="text" placeholder="e.g. 2nd, 3rd, All" value={formData.years} onChange={(e) => setFormData({ ...formData, years: e.target.value })} required />
                    </div>
                  </div>
                  <div className="modal-actions">
                    <button type="button" className="cancel-btn" onClick={() => setShowEventModal(false)}>Cancel</button>
                    <button type="submit" className="save-btn">Post Event</button>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Modal for Managing Event */}
        <AnimatePresence>
          {showManageModal && currentEvent && (
            <motion.div className="modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowManageModal(false)}>
              <motion.div className="glass-modal large" initial={{ scale: 0.9, y: 40 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 40 }} onClick={e => e.stopPropagation()}>
                <div className="manage-modal-header">
                  <h2>Manage Event - {currentEvent.title}</h2>
                  <div className="modal-tabs">
                    <button className={activeTab === 'details' ? 'active' : ''} onClick={() => setActiveTab('details')}>Details</button>
                    <button className={activeTab === 'participants' ? 'active' : ''} onClick={() => setActiveTab('participants')}>Participants ({currentEvent.participants.length})</button>
                  </div>
                </div>

                {activeTab === 'details' ? (
                  <form onSubmit={handleSaveEvent} className="dynamic-form">
                    <div className="form-row">
                      <div className="form-group full">
                        <label>Event Name</label>
                        <input type="text" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required />
                      </div>
                    </div>
                    <div className="form-row">
                      <div className="form-group">
                        <label>Date</label>
                        <input type="date" value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} required />
                      </div>
                      <div className="form-group">
                        <label>Time</label>
                        <input type="time" value={formData.time} onChange={(e) => setFormData({ ...formData, time: e.target.value })} required />
                      </div>
                    </div>
                    <div className="form-row">
                      <div className="form-group">
                        <label>Allowed Departments</label>
                        <input type="text" value={formData.departments} onChange={(e) => setFormData({ ...formData, departments: e.target.value })} required />
                      </div>
                      <div className="form-group">
                        <label>Allowed Years</label>
                        <input type="text" value={formData.years} onChange={(e) => setFormData({ ...formData, years: e.target.value })} required />
                      </div>
                    </div>
                    <div className="form-row">
                      <div className="form-group">
                        <label>Status</label>
                        <select value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })} className="styled-select">
                          <option value="Active">Active</option>
                          <option value="Draft">Draft</option>
                          <option value="Completed">Completed</option>
                        </select>
                      </div>
                    </div>
                    <div className="modal-actions">
                      <button type="button" className="cancel-btn" onClick={() => setShowManageModal(false)}>Cancel</button>
                      <button type="submit" className="save-btn">Save Changes</button>
                    </div>
                  </form>
                ) : (
                  <div className="participants-view">
                    {currentEvent.participants.length === 0 ? (
                      <p className="empty-state">No participants have registered yet.</p>
                    ) : (
                      <div className="table-responsive">
                        <table className="participants-table">
                          <thead>
                            <tr>
                              <th>Name</th>
                              <th>Roll No</th>
                              <th>Department</th>
                              <th>Action</th>
                            </tr>
                          </thead>
                          <tbody>
                            {currentEvent.participants.map(p => (
                              <tr key={p.id}>
                                <td>{p.name}</td>
                                <td><strong>{p.rollNo}</strong></td>
                                <td>{p.department}</td>
                                <td>
                                  <button className="icon-btn edit"><Edit3 size={16} /></button>
                                  <button className="icon-btn delete"><Trash2 size={16} /></button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                    <div className="modal-actions">
                      <button type="button" className="cancel-btn" onClick={() => setShowManageModal(false)}>Close</button>
                    </div>
                  </div>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Members Management Modal */}
        <AnimatePresence>
          {showMembersModal && (
            <motion.div className="modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowMembersModal(false)}>
              <motion.div className="glass-modal large" initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 20 }} onClick={e => e.stopPropagation()}>
                <div className="manage-modal-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h2 style={{ margin: 0 }}>Club Members Directory</h2>
                  <button className="create-btn" onClick={handleAddMember} style={{ padding: '0.5rem 1rem', fontSize: '0.9rem', borderRadius: '12px' }}>
                    <Plus size={16} /> Add Member
                  </button>
                </div>
                
                <div className="participants-view">
                  <table className="participants-table">
                    <thead>
                      <tr>
                        <th>Role</th>
                        <th>Name</th>
                        <th>Roll No</th>
                        <th>Department</th>
                        <th style={{ textAlign: 'right' }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {members.map(m => {
                        const isEditing = editingMemberId === m.id;
                        return (
                          <tr key={m.id}>
                            <td>
                              {isEditing ? (
                                <select style={{ padding: '0.4rem', borderRadius: '6px', border: '1px solid #ccc', outline: 'none' }} value={editMemberForm.role} onChange={e => setEditMemberForm({...editMemberForm, role: e.target.value})}>
                                  <option value="President">President</option>
                                  <option value="Vice President">Vice President</option>
                                  <option value="Overall Coordinator">Overall Coordinator</option>
                                  <option value="Member">Member</option>
                                </select>
                              ) : (
                                <span className="admin-badge" style={{ 
                                  background: m.role === 'Member' ? 'rgba(0,0,0,0.05)' : '#000', 
                                  color: m.role === 'Member' ? '#666' : '#fff' 
                                }}>
                                  {m.role}
                                </span>
                              )}
                            </td>
                            <td>
                              {isEditing ? (
                                <input style={{ padding: '0.4rem', borderRadius: '6px', border: '1px solid #ccc', outline: 'none' }} value={editMemberForm.name} onChange={e => setEditMemberForm({...editMemberForm, name: e.target.value})} />
                              ) : m.name}
                            </td>
                            <td>
                              {isEditing ? (
                                <input style={{ padding: '0.4rem', borderRadius: '6px', border: '1px solid #ccc', outline: 'none', width: '100px' }} value={editMemberForm.rollNo} onChange={e => setEditMemberForm({...editMemberForm, rollNo: e.target.value})} />
                              ) : m.rollNo}
                            </td>
                            <td>
                              {isEditing ? (
                                <input style={{ padding: '0.4rem', borderRadius: '6px', border: '1px solid #ccc', outline: 'none', width: '80px' }} value={editMemberForm.department} onChange={e => setEditMemberForm({...editMemberForm, department: e.target.value})} />
                              ) : m.department}
                            </td>
                            <td style={{ textAlign: 'right' }}>
                              {isEditing ? (
                                <button className="icon-btn" onClick={handleSaveMember} style={{ background: '#000', color: '#fff' }}><CheckCircle2 size={16} /></button>
                              ) : (
                                <>
                                  <button className="icon-btn edit" onClick={() => handleEditMember(m)}><Edit3 size={16} /></button>
                                  <button className="icon-btn delete" onClick={() => handleDeleteMember(m.id)}><Trash2 size={16} /></button>
                                </>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                      {members.length === 0 && (
                        <tr><td colSpan="5" className="empty-state">No members found.</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
                
                <div className="modal-actions" style={{ marginTop: '2rem' }}>
                  <button className="cancel-btn" onClick={() => setShowMembersModal(false)}>Close</button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <style>{`
          .admin-wrapper { min-height: 100vh; background: #fbfbfd; }
          .intro-overlay { position: fixed; inset: 0; background: #fbfbfd; z-index: 9999; display: flex; align-items: center; justify-content: center; overflow: hidden; }
          .intro-overlay h1 { font-size: 5rem; font-weight: 900; color: #000; letter-spacing: -0.04em; margin: 0; text-transform: uppercase; }
          .glass-nav { position: fixed; top: 0; left: 0; right: 0; height: 100px; background: rgba(255, 255, 255, 0.7); backdrop-filter: saturate(180%) blur(20px); -webkit-backdrop-filter: saturate(180%) blur(20px); border-bottom: 1px solid rgba(0, 0, 0, 0.05); z-index: 100; display: flex; align-items: center; }
          .nav-content { width: 100%; max-width: 1200px; margin: 0 auto; padding: 0 2rem; display: flex; justify-content: space-between; align-items: center; }
          .nav-actions { display: flex; align-items: center; gap: 1.5rem; }
          .admin-badge { background: #000; color: #fff; padding: 0.4rem 0.8rem; border-radius: 20px; font-size: 0.8rem; font-weight: 600; letter-spacing: 0.5px; text-transform: uppercase; }
          .logout-btn { display: flex; align-items: center; gap: 0.5rem; background: rgba(0,0,0,0.05); color: #1a1a1a; padding: 0.6rem 1.2rem; border-radius: 20px; font-weight: 600; font-size: 0.9rem; transition: all 0.3s ease; }
          .logout-btn:hover { background: rgba(0,0,0,0.1); }
          .admin-header { padding-top: 150px; padding-bottom: 50px; background: linear-gradient(180deg, rgba(0,122,255,0.03) 0%, rgba(255,255,255,0) 100%); }
          .header-inner { max-width: 1200px; margin: 0 auto; padding: 0 2rem; display: flex; justify-content: space-between; align-items: flex-end; }
          .header-inner h1 { font-size: 3.5rem; line-height: 1.1; color: #1d1d1f; font-weight: 800; font-style: italic; letter-spacing: -0.04em; margin-bottom: 0.5rem; }
          .header-inner p { font-size: 1.1rem; color: #86868b; max-width: 500px; }
          .create-btn { background: #000; color: #fff; padding: 1rem 1.5rem; border-radius: 20px; font-weight: 600; font-size: 1rem; display: flex; align-items: center; gap: 0.5rem; box-shadow: 0 10px 20px rgba(0,0,0,0.1); }
          .dashboard-content { max-width: 1200px; margin: 0 auto; padding: 2rem 2rem 8rem; }
          .stats-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2rem; margin-bottom: 3rem; }
          .clickable-stat { cursor: pointer; transition: transform 0.2s ease, box-shadow 0.2s ease; }
          .clickable-stat:hover { transform: translateY(-5px); box-shadow: 0 15px 35px rgba(0,0,0,0.08); }
          .glass-panel { background: rgba(255, 255, 255, 0.6); backdrop-filter: blur(40px); border: 1px solid rgba(255, 255, 255, 0.8); box-shadow: 0 8px 30px rgba(0, 0, 0, 0.04); border-radius: 24px; padding: 2rem; display: flex; align-items: center; gap: 1.5rem; }
          .stat-icon { width: 64px; height: 64px; border-radius: 20px; background: rgba(0, 0, 0, 0.05); color: #000; display: flex; align-items: center; justify-content: center; }
          .logo-container-nav img { height: 75px; object-fit: contain; }
          .stat-info h3 { font-size: 0.95rem; color: #86868b; font-weight: 600; margin-bottom: 0.2rem; }
          .stat-value { font-size: 2.5rem; color: #1d1d1f; font-weight: 700; line-height: 1; }
          .panel { background: #fff; border-radius: 24px; padding: 2.5rem; box-shadow: 0 10px 40px rgba(0,0,0,0.03); border: 1px solid rgba(0,0,0,0.05); }
          .panel-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; }
          .panel-header h2 { font-size: 1.8rem; color: #1d1d1f; }
          .filter-btn { padding: 0.6rem 1rem; border-radius: 12px; background: rgba(0,0,0,0.05); font-weight: 600; border: none; cursor: pointer; }
          .event-list { display: flex; flex-direction: column; gap: 1rem; }
          .list-item { display: flex; justify-content: space-between; align-items: center; padding: 1.5rem; border-radius: 16px; border: 1px solid rgba(0,0,0,0.05); transition: all 0.3s ease; }
          .list-item:hover { border-color: rgba(0,0,0,0.1); background: #fbfbfd; transform: translateX(5px); }
          .item-main h4 { font-size: 1.2rem; color: #1d1d1f; margin-bottom: 0.4rem; }
          .item-date { display: flex; align-items: center; gap: 0.4rem; font-size: 0.9rem; color: #86868b; font-weight: 500; }
          .item-stats { display: flex; align-items: center; gap: 2rem; }
          .participants { display: flex; align-items: center; gap: 0.4rem; color: #666; font-size: 0.95rem; font-weight: 500; }
          .status-badge { display: flex; align-items: center; gap: 0.3rem; padding: 0.4rem 0.8rem; border-radius: 20px; font-size: 0.85rem; font-weight: 600; }
          .status-badge.active { background: rgba(0, 0, 0, 0.05); color: #000; }
          .status-badge.draft { background: rgba(0,0,0,0.05); color: #666; }
          .manage-btn { color: #000; background: rgba(0,0,0,0.05); padding: 0.6rem 1.2rem; border-radius: 12px; font-weight: 600; cursor: pointer; border: none; }
          .empty-state { padding: 3rem; text-align: center; color: #888; font-weight: 500; }
          .modal-overlay { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.4); backdrop-filter: blur(8px); z-index: 1000; display: flex; align-items: center; justify-content: center; }
          .glass-modal { background: rgba(255, 255, 255, 0.95); backdrop-filter: blur(40px); border: 1px solid rgba(255, 255, 255, 0.5); border-radius: 24px; padding: 2.5rem; width: 90%; max-width: 550px; box-shadow: 0 20px 60px rgba(0,0,0,0.15); max-height: 90vh; overflow-y: auto; }
          .glass-modal.large { max-width: 800px; }
          .manage-modal-header { border-bottom: 1px solid rgba(0,0,0,0.05); margin-bottom: 1.5rem; padding-bottom: 1rem; }
          .manage-modal-header h2 { font-size: 1.6rem; color: #1d1d1f; margin-bottom: 1rem; }
          .modal-tabs { display: flex; gap: 1rem; }
          .modal-tabs button { background: none; border: none; font-size: 1rem; padding: 0.5rem 0; color: #888; cursor: pointer; font-weight: 600; position: relative; }
          .modal-tabs button.active { color: #000; }
          .modal-tabs button.active::after { content: ''; position: absolute; bottom: -1rem; left: 0; right: 0; height: 3px; background: #000; border-radius: 3px 3px 0 0; }
          .dynamic-form { display: flex; flex-direction: column; gap: 1.2rem; }
          .form-row { display: flex; gap: 1.5rem; }
          .form-group { flex: 1; display: flex; flex-direction: column; gap: 0.5rem; }
          .form-group.full { width: 100%; }
          .form-group label { font-size: 0.9rem; color: #444; font-weight: 600; }
          .form-group input, .styled-select { width: 100%; box-sizing: border-box; padding: 0.9rem 1.2rem; border-radius: 12px; border: 1px solid rgba(0,0,0,0.1); font-size: 1rem; background: #f9f9f9; outline: none; transition: all 0.2s ease; }
          .form-group input:focus, .styled-select:focus { border-color: #000; box-shadow: 0 0 0 3px rgba(0,0,0,0.05); background: #fff; }
          .modal-actions { display: flex; justify-content: flex-end; gap: 1rem; margin-top: 1.5rem; border-top: 1px solid rgba(0,0,0,0.05); padding-top: 1.5rem; }
          .cancel-btn { padding: 0.8rem 1.5rem; border-radius: 12px; background: rgba(0,0,0,0.05); color: #1d1d1f; font-weight: 600; border: none; cursor: pointer; }
          .save-btn { padding: 0.8rem 1.5rem; border-radius: 12px; background: #000; color: #fff; font-weight: 600; border: none; cursor: pointer; }
          .participants-view { min-height: 300px; display: flex; flex-direction: column; justify-content: space-between; }
          .participants-table { width: 100%; border-collapse: collapse; text-align: left; }
          .participants-table th { padding: 1rem; background: #fbfbfd; border-bottom: 2px solid #eee; color: #888; font-weight: 600; font-size: 0.9rem; }
          .participants-table td { padding: 1rem; border-bottom: 1px solid #f0f0f0; color: #1d1d1f; vertical-align: middle; }
          .icon-btn { background: none; border: none; cursor: pointer; padding: 0.4rem; margin-right: 0.5rem; border-radius: 8px; }
          .icon-btn.edit { color: #000; background: rgba(0,0,0,0.05); }
          .icon-btn.delete { color: #000; background: rgba(0,0,0,0.05); }
          @media (max-width: 992px) {
            .stats-grid { grid-template-columns: 1fr; }
            .header-inner { flex-direction: column; align-items: flex-start; gap: 1rem; }
            .item-stats { flex-direction: column; align-items: flex-end; gap: 0.5rem; }
            .form-row { flex-direction: column; gap: 1.2rem; }
          }
        `}</style>
      </div>
    </>
  );
};

export default AdminPortal;
