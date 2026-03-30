import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Calendar, Users, LogOut, Activity, Zap, Info, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from './context/AppContext';

const clubs = [
  { id: 1, name: 'Infinitus', category: 'Tech & Innovation', members: 120 },
  { id: 2, name: 'Artist League', category: 'Creative Arts', members: 85 },
  { id: 3, name: 'UBA', category: 'Social Service', members: 200 },
  { id: 4, name: 'NSS', category: 'Community Service', members: 350 },
  { id: 5, name: 'Nippon', category: 'Culture & Language', members: 50 },
  { id: 6, name: 'Helios', category: 'Astronomy & Physics', members: 75 },
  { id: 7, name: 'STEAM', category: 'Multidisciplinary', members: 150 },
  { id: 8, name: 'Wistem', category: 'Women in STEM', members: 110 },
];

const StudentPortal = () => {
  const navigate = useNavigate();
  const containerRef = useRef(null);
  
  const [showIntro, setShowIntro] = useState(true);
  const { events, registerForEvent, joinedClubs, joinClub } = useAppContext();
  const [successToast, setSuccessToast] = useState('');

  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [registrationType, setRegistrationType] = useState(null); // 'event' or 'club'
  const [activeItem, setActiveItem] = useState(null);
  const [formData, setFormData] = useState({ name: '', rollNo: '', department: '', phone: '' });

  const activeEvents = events.filter(e => e.status === 'Active');

  useEffect(() => {
    const timer = setTimeout(() => setShowIntro(false), 1500);
    return () => clearTimeout(timer);
  }, []);
  
  useEffect(() => {
    if (showModal) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'auto';
  }, [showModal]);

  // Horizontal Scroll Logic
  const horizontalScrollRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: horizontalScrollRef });
  
  // 2 panels => scroll across 200vw. We stop at -50% so the 2nd panel fills the view entirely.
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);

  const openModal = (type, item) => {
    setRegistrationType(type);
    setActiveItem(item);
    setFormData({ name: '', rollNo: '', department: '', phone: '' });
    setShowModal(true);
  };

  const [localRegisteredEvents, setLocalRegisteredEvents] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.rollNo) return;

    if (registrationType === 'event') {
      registerForEvent(activeItem.id, formData);
      setLocalRegisteredEvents([...localRegisteredEvents, activeItem.id]);
      setSuccessToast(`You successfully registered for ${activeItem.title}!`);
    } else if (registrationType === 'club') {
      joinClub(activeItem.id);
      setSuccessToast(`Welcome! You have successfully joined ${activeItem.name}!`);
    }
    
    setShowModal(false);
    setTimeout(() => setSuccessToast(''), 3000);
  };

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

      <div className="portal-wrapper">
        <nav className="glass-nav">
          <div className="nav-content">
            <div className="logo-container-nav">
              <img src="/assets/images/institute-logo.png" alt="RIT" onError={(e) => { e.target.style.display = 'none'; }} />
            </div>
            <button className="logout-btn" onClick={() => navigate('/')}>
              <LogOut size={18} /> Logout
            </button>
          </div>
        </nav>

        {/* Massive 300vh block to create the horizontal scroll tether effect */}
        <div ref={horizontalScrollRef} className="horizontal-spacer">
          <div className="sticky-window">
             <motion.div className="horizontal-flex-content" style={{ x }}>
                
                {/* Panel 1: Hero Section */}
                <section className="h-panel hero-section">
                  <div className="hero-content">

                    <motion.h1 className="massive-title" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }}>
                      DISCOVER<br/>YOUR<br/>
                      <motion.span 
                        className="passion-text"
                        whileHover={{ scale: 1.05 }}
                        transition={{ type: "spring", stiffness: 300, damping: 10 }}
                      >
                        PASSION
                      </motion.span>
                    </motion.h1>
                    <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="hero-subtext">
                      Scroll down to explore dynamic events and build your profile in this premium ecosystem.
                    </motion.p>
                    <motion.div 
                      className="scroll-indicator"
                      animate={{ y: [0, 10, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <ChevronRight size={32} style={{ transform: 'rotate(90deg)', opacity: 0.4 }} />
                    </motion.div>
                  </div>
                </section>

                {/* Panel 2: Events Section */}
                <section className="h-panel content-section">
                  <div className="panel-inner">
                    <div className="section-header">
                      <h2>Campus Live Events</h2>
                    </div>

                    <div className="vertical-scroll-area">
                      <div className="events-grid">
                        {activeEvents.map((event, i) => {
                          const hasRegistered = localRegisteredEvents.includes(event.id);
                          return (
                            <motion.div key={event.id} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.05 }} className="glass-card event-card">
                              <div className="event-date">
                                <Calendar size={18} /> {event.date} - {event.time}
                              </div>
                              <h3>{event.title}</h3>
                              <p className="event-club">{event.club}</p>
                              
                              <div className="event-details-meta">
                                <span className="metadata"><Users size={14} /> Open to: {event.departments} ({event.years})</span>
                                <span className="metadata"><Activity size={14} /> Enrolled: {event.participants.length}</span>
                              </div>

                              <div className="event-footer">
                                <span className="event-status">{event.status}</span>
                                {hasRegistered ? (
                                  <button className="action-btn success-bg" disabled>Registered</button>
                                ) : (
                                  <button className="action-btn" onClick={() => openModal('event', event)}>Register</button>
                                )}
                              </div>
                            </motion.div>
                          );
                        })}
                        {activeEvents.length === 0 && (
                          <div style={{gridColumn: '1 / -1', padding: '3rem', textAlign: 'center', color: '#888'}}>
                            No active events at the moment.
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </section>

             </motion.div>
          </div>
        </div>

        {/* Panel 3: Clubs Section (Vertical Scroll natively) */}
        <section className="v-panel content-section">
          <div className="panel-inner">
            <div className="section-header">
              <h2>Clubs Ecosystem</h2>
            </div>
            <div className="clubs-grid">
              {clubs.map((club, i) => {
                const isJoined = joinedClubs.includes(club.id);
                return (
                  <motion.div key={club.id} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.05 }} className="glass-card club-card">
                    <div className="club-icon"><Activity size={24} /></div>
                    <h3>{club.name}</h3>
                    <p className="club-category">{club.category}</p>
                    <div className="club-footer">
                      <span className="member-count"><Users size={14} /> {club.members + (isJoined ? 1 : 0)} members</span>
                      {isJoined ? (
                        <button className="join-btn" style={{ color: '#000' }} disabled>Joined</button>
                      ) : (
                        <button className="join-btn" onClick={() => openModal('club', club)}>Join</button>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Universal Registration Modal */}
        <AnimatePresence>
          {showModal && activeItem && (
            <motion.div className="modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowModal(false)}>
              <motion.div className="glass-modal" initial={{ scale: 0.9, y: 40 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 40 }} onClick={e => e.stopPropagation()}>
                <h2>
                  {registrationType === 'event' ? 'Register Event: ' : 'Join Club: '}
                  {registrationType === 'event' ? activeItem.title : activeItem.name}
                </h2>
                <p className="modal-subtitle">Secure your spot by filling out your student verification details below.</p>
                
                <form onSubmit={handleSubmit} className="dynamic-form">
                  <div className="form-row">
                    <div className="form-group full">
                      <label>Full Name</label>
                      <input type="text" placeholder="e.g. John Doe" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required autoFocus/>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Roll Number</label>
                      <input type="text" placeholder="e.g. 21CS001" value={formData.rollNo} onChange={(e) => setFormData({...formData, rollNo: e.target.value})} required/>
                    </div>
                    <div className="form-group">
                      <label>Department</label>
                      <input type="text" placeholder="e.g. CSE" value={formData.department} onChange={(e) => setFormData({...formData, department: e.target.value})} required/>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group full">
                      <label>Contact Phone</label>
                      <input type="tel" placeholder="e.g. +91 9876543210" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} required/>
                    </div>
                  </div>
                  <div className="modal-actions">
                    <button type="button" className="cancel-btn" onClick={() => setShowModal(false)}>Cancel</button>
                    <button type="submit" className="save-btn">{registrationType === 'event' ? 'Confirm Registration' : 'Confirm Join'}</button>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Global Toast for Success */}
        <AnimatePresence>
          {successToast && (
            <motion.div initial={{ opacity: 0, y: 50, x: '-50%' }} animate={{ opacity: 1, y: 0, x: '-50%' }} exit={{ opacity: 0, y: 50, x: '-50%' }} className="toast-notification">
              <Info size={18} /> {successToast}
            </motion.div>
          )}
        </AnimatePresence>

        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@900&display=swap');

          /* Basic Reusables */
          .portal-wrapper { min-height: 100vh; background: #fbfbfd; position: relative; }
          .intro-overlay { position: fixed; inset: 0; background: #fbfbfd; z-index: 9999; display: flex; align-items: center; justify-content: center; overflow: hidden; }
          .intro-overlay h1 { font-size: 5rem; font-weight: 900; color: #000; letter-spacing: -0.04em; margin: 0; text-transform: uppercase; }
          
          /* Glass Nav */
          .glass-nav { position: fixed; top: 0; left: 0; right: 0; height: 100px; background: rgba(255, 255, 255, 0.7); backdrop-filter: saturate(180%) blur(20px); -webkit-backdrop-filter: saturate(180%) blur(20px); border-bottom: 1px solid rgba(0, 0, 0, 0.05); z-index: 100; display: flex; align-items: center; }
          .nav-content { width: 100%; max-width: 1400px; margin: 0 auto; padding: 0 2rem; display: flex; justify-content: space-between; align-items: center; }
          .logo-container-nav img { height: 75px; object-fit: contain; }
          .logout-btn { display: flex; align-items: center; gap: 0.5rem; background: rgba(0,0,0,0.05); color: #1a1a1a; padding: 0.6rem 1.2rem; border-radius: 20px; font-weight: 600; font-size: 0.9rem; transition: all 0.3s ease; border: none; cursor: pointer; }
          .logout-btn:hover { background: rgba(0,0,0,0.1); }

          /* Horizontal Scrollytelling Rig */
          .horizontal-spacer {
            height: 200vh; /* creates the physical scroll distance */
            position: relative;
          }
          .sticky-window {
            position: sticky;
            top: 0;
            height: 100vh;
            width: 100vw;
            overflow: hidden; /* Hide the spilling 200vw container */
            background: #fbfbfd;
          }
          .horizontal-flex-content {
            display: flex;
            height: 100%;
            width: 200vw; /* 2 panels wide exactly */
            will-change: transform;
          }
          .v-panel {
            width: 100vw;
            min-height: 100vh;
            display: flex;
            align-items: flex-start;
            justify-content: center;
            padding-top: 100px;
            position: relative;
            z-index: 10;
            background: #fbfbfd;
          }
          .h-panel {
            width: 100vw;
            height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding-top: 100px; /* offset the fixed navbar securely */
            position: relative;
          }

          /* Panel 1: Massive Hero */
          .hero-section {
            flex-direction: column;
            text-align: center;
          }
          .hero-content {
            width: 100%;
            max-width: 1400px;
            padding: 0 2rem;
            display: flex;
            flex-direction: column;
            align-items: center;
          }
          .badge { display: inline-flex; align-items: center; gap: 0.5rem; background: rgba(0, 0, 0, 0.05); color: #000; padding: 0.5rem 1rem; border-radius: 30px; font-weight: 600; font-size: 0.9rem; margin-bottom: 2rem; }
          
          .massive-title {
            font-family: 'Montserrat', sans-serif;
            font-size: min(12vw, 22vh);
            font-weight: 900;
            line-height: 0.85;
            color: #000;
            margin: 0.5rem 0;
            text-transform: uppercase;
            letter-spacing: -0.02em;
          }

          .passion-text {
            display: inline-block;
            color: #fff;
            -webkit-text-stroke: 3px #000;
            text-shadow: 10px 10px 0px rgba(0,0,0,0.1);
            cursor: pointer;
          }

          .hero-subtext { font-size: 1.2rem; color: #666; max-width: 600px; line-height: 1.6; margin-top: 2rem; }
          .scroll-indicator { margin-top: 4rem; }

          /* Panel 2 & 3: Content Displays */
          .content-section {
            align-items: flex-start;
          }
          .panel-inner {
            width: 100%;
            height: 100%;
            max-width: 1400px;
            margin: 0 auto;
            padding: 4rem 2rem;
            display: flex;
            flex-direction: column;
          }
          .section-header { margin-bottom: 2rem; display: flex; justify-content: space-between; align-items: flex-end; }
          .section-header h2 { font-size: 2rem; color: #1d1d1f; }
          
          /* Custom scroll area for cards so horizontal is untouched */
          .vertical-scroll-area {
            flex: 1;
            overflow-y: auto;
            padding-right: 1.5rem;
            padding-bottom: 4rem;
          }
          .vertical-scroll-area::-webkit-scrollbar { width: 8px; }
          .vertical-scroll-area::-webkit-scrollbar-track { background: transparent; }
          .vertical-scroll-area::-webkit-scrollbar-thumb { background: rgba(0,0,0,0.1); border-radius: 4px; }
          .vertical-scroll-area::-webkit-scrollbar-thumb:hover { background: rgba(0,0,0,0.2); }

          /* Grids & Cards */
          .events-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 2rem; }
          .clubs-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 2rem; }
          
          .text-gradient { background: linear-gradient(135deg, #000 0%, #333 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
          .glass-card { background: rgba(255, 255, 255, 0.8); backdrop-filter: blur(30px); border: 1px solid rgba(255, 255, 255, 0.6); box-shadow: 0 10px 30px rgba(0, 0, 0, 0.03); border-radius: 24px; padding: 2.2rem; transition: transform 0.3s ease, box-shadow 0.3s ease; }
          .glass-card:hover { transform: translateY(-5px); box-shadow: 0 20px 40px rgba(0,0,0,0.06); }
          
          .event-date { display: inline-flex; align-items: center; gap: 0.4rem; font-size: 0.85rem; font-weight: 600; color: #86868b; margin-bottom: 1rem; }
          .event-card h3 { font-size: 1.4rem; color: #1d1d1f; margin-bottom: 0.5rem; }
          .event-club { color: #000; font-weight: 600; font-size: 0.95rem; margin-bottom: 1.5rem; }
          .event-details-meta { display: flex; flex-direction: column; gap: 0.5rem; margin-bottom: 2rem; padding: 1rem; background: rgba(0,0,0,0.02); border-radius: 12px; }
          .metadata { font-size: 0.85rem; color: #555; display: flex; align-items: center; gap: 0.4rem; font-weight: 500;}
          .event-footer { margin-top: auto; display: flex; justify-content: space-between; align-items: center; }
          .event-status { background: rgba(0,0,0,0.05); padding: 0.4rem 0.8rem; border-radius: 12px; font-size: 0.8rem; font-weight: 600; color: #1d1d1f; }
          .action-btn { background: #000; color: #fff; padding: 0.6rem 1.4rem; border-radius: 14px; font-weight: 600; font-size: 0.95rem; border: none; cursor: pointer; transition: all 0.2s ease; }
          .action-btn:hover:not(:disabled) { background: #333; }
          .action-btn.success-bg { background: rgba(0, 0, 0, 0.05); color: #000; cursor: default; }
          
          .club-card { text-align: center; display: flex; flex-direction: column; align-items: center; }
          .club-icon { width: 64px; height: 64px; background: rgba(0, 0, 0, 0.05); color: #000; border-radius: 20px; display: flex; align-items: center; justify-content: center; margin-bottom: 1.2rem; }
          .club-card h3 { font-size: 1.3rem; color: #1d1d1f; margin-bottom: 0.3rem; }
          .club-category { color: #86868b; font-size: 0.95rem; margin-bottom: 2rem; }
          .club-footer { margin-top: auto; width: 100%; display: flex; justify-content: space-between; align-items: center; border-top: 1px solid rgba(0,0,0,0.05); padding-top: 1.2rem; }
          .member-count { display: flex; align-items: center; gap: 0.4rem; font-size: 0.9rem; color: #86868b; font-weight: 600; }
          .join-btn { color: #000; background: transparent; font-weight: 600; font-size: 0.95rem; border: none; cursor: pointer; transition: color 0.2s ease;}

          /* Modals & Toasts */
          .modal-overlay { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.4); backdrop-filter: blur(8px); z-index: 1000; display: flex; align-items: center; justify-content: center; }
          .glass-modal { background: #fff; border-radius: 24px; padding: 2.5rem; width: 90%; max-width: 500px; box-shadow: 0 20px 60px rgba(0,0,0,0.15); }
          .glass-modal h2 { font-size: 1.6rem; color: #1d1d1f; margin-bottom: 0.3rem; }
          .modal-subtitle { font-size: 0.95rem; color: #666; margin-bottom: 1.5rem; }
          .dynamic-form { display: flex; flex-direction: column; gap: 1.2rem; }
          .form-row { display: flex; gap: 1.5rem; }
          .form-group { flex: 1; display: flex; flex-direction: column; gap: 0.5rem; }
          .form-group.full { width: 100%; }
          .form-group label { font-size: 0.9rem; color: #444; font-weight: 700; }
          .form-group input { width: 100%; box-sizing: border-box; padding: 1rem 1.2rem; border-radius: 12px; border: 1px solid rgba(0,0,0,0.1); font-size: 1rem; background: #f9f9f9; outline: none; transition: all 0.2s ease; }
          .form-group input:focus { border-color: #000; box-shadow: 0 0 0 3px rgba(0,0,0,0.05); background: #fff; }
          .modal-actions { display: flex; justify-content: flex-end; gap: 1rem; margin-top: 1.5rem; border-top: 1px solid rgba(0,0,0,0.05); padding-top: 1.5rem; }
          .cancel-btn { padding: 0.8rem 1.5rem; border-radius: 12px; background: rgba(0,0,0,0.05); color: #1d1d1f; font-weight: 700; border: none; cursor: pointer; }
          .save-btn { padding: 0.8rem 1.5rem; border-radius: 12px; background: #000; color: #fff; font-weight: 700; border: none; cursor: pointer; }
          
          .toast-notification { position: fixed; bottom: 30px; left: 50%; transform: translateX(-50%); background: #1d1d1f; color: #fff; padding: 1rem 2rem; border-radius: 30px; font-weight: 600; display: flex; align-items: center; gap: 0.8rem; box-shadow: 0 10px 30px rgba(0,0,0,0.2); z-index: 1000; }
          
          @media (max-width: 992px) { .form-row { flex-direction: column; gap: 1.2rem; } }
        `}</style>
      </div>
    </>
  );
};

export default StudentPortal;
