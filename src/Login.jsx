import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { User, ShieldCheck, ArrowRight, Loader } from 'lucide-react';

const Login = () => {
  const [role, setRole] = useState('student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      
      if (role === 'club') {
        // Validate club email format <clubname>@ritchennai.edu.in
        const clubRegex = /^[a-zA-Z0-9]+@ritchennai\.edu\.in$/;
        if (!clubRegex.test(email)) {
          setError('Invalid club email format. Use <clubname>@ritchennai.edu.in');
          return;
        }
        
        // Allowed clubs checking (simplified regex)
        const allowedClubs = ["infinitus", "artistleague", "uba", "nss", "nippon", "helios", "steam", "wistem"];
        const clubPrefix = email.split('@')[0].toLowerCase();
        
        if (!allowedClubs.includes(clubPrefix)) {
          setError('Club not recognized. Contact administration.');
          return;
        }
        
        navigate('/admin', { state: { currentClub: clubPrefix } });
      } else {
        // Student login
        if (email && password) {
          navigate('/student');
        } else {
          setError('Please fill in all fields');
        }
      }
    }, 1200);
  };

  return (
    <div className="login-wrapper">
      <div className="logo-container">
        {/* The user will drop the logo in /assets/images folder */}
        <img src="/assets/images/institute-logo.png" alt="RIT Logo" onError={(e) => { e.target.style.display = 'none'; }} />
      </div>

      <motion.div 
        className="glass-login-panel"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="login-header">
          <motion.h1 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            RIT Ecosystem
          </motion.h1>
          <p>Seamlessly manage and explore club activities</p>
        </div>

        <div className="role-toggle">
          <button 
            className={`toggle-btn ${role === 'student' ? 'active' : ''}`}
            onClick={() => { setRole('student'); setError(''); }}
            type="button"
          >
            <User size={18} /> Student
          </button>
          <button 
            className={`toggle-btn ${role === 'club' ? 'active' : ''}`}
            onClick={() => { setRole('club'); setError(''); }}
            type="button"
          >
            <ShieldCheck size={18} /> Club Admin
          </button>
        </div>

        <form onSubmit={handleLogin} className="login-form">
          <AnimatePresence mode="wait">
            <motion.div 
              key={role}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              className="input-group"
            >
              <label>{role === 'student' ? 'Student Email / Roll No' : 'Club Email'}</label>
              <input 
                type="text" 
                placeholder={role === 'student' ? "e.g., student@ritchennai.edu.in" : "e.g., helios@ritchennai.edu.in"}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </motion.div>
          </AnimatePresence>

          <div className="input-group">
            <label>Password</label>
            <input 
              type="password" 
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <AnimatePresence>
            {error && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="error-message"
              >
                {error}
              </motion.div>
            )}
          </AnimatePresence>

          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="submit-btn" 
            type="submit"
            disabled={loading}
          >
            {loading ? <Loader className="spin" size={20} /> : (
              <>
                Continue <ArrowRight size={18} />
              </>
            )}
          </motion.button>
        </form>
      </motion.div>

      <style>{`
        .login-wrapper {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #fdfbfb 0%, #ebedee 100%);
          position: relative;
        }

        .glass-login-panel {
          background: rgba(255, 255, 255, 0.7);
          backdrop-filter: blur(25px);
          -webkit-backdrop-filter: blur(25px);
          border: 1px solid rgba(255, 255, 255, 0.5);
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.05);
          border-radius: 30px;
          padding: 3rem;
          width: 100%;
          max-width: 440px;
        }

        .login-header {
          text-align: center;
          margin-bottom: 2.5rem;
        }
        .login-header h1 {
          font-size: 2rem;
          color: #1a1a1a;
          margin-bottom: 0.5rem;
          font-weight: 700;
        }
        .login-header p {
          color: #666;
          font-size: 0.95rem;
        }

        .role-toggle {
          display: flex;
          background: rgba(0, 0, 0, 0.04);
          padding: 0.4rem;
          border-radius: 16px;
          margin-bottom: 2rem;
        }
        .toggle-btn {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          padding: 0.8rem;
          background: transparent;
          color: #666;
          font-weight: 600;
          font-size: 0.9rem;
          border-radius: 12px;
          transition: all 0.3s ease;
        }
        .toggle-btn.active {
          background: #fff;
          color: #1a1a1a;
          box-shadow: 0 2px 10px rgba(0,0,0,0.05);
        }

        .login-form {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .input-group label {
          display: block;
          font-size: 0.85rem;
          color: #444;
          margin-bottom: 0.5rem;
          font-weight: 600;
        }
        .input-group input {
          width: 100%;
          padding: 1rem 1.2rem;
          border-radius: 14px;
          border: 1px solid rgba(0,0,0,0.08);
          background: rgba(255,255,255,0.8);
          font-size: 1rem;
          transition: all 0.3s ease;
          outline: none;
        }
        .input-group input:focus {
          border-color: #007aff;
          box-shadow: 0 0 0 3px rgba(0, 122, 255, 0.15);
        }

        .submit-btn {
          margin-top: 1rem;
          background: #1a1a1a;
          color: #fff;
          padding: 1.2rem;
          border-radius: 16px;
          font-size: 1.05rem;
          font-weight: 600;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.8rem;
          box-shadow: 0 4px 15px rgba(0,0,0,0.1);
        }

        .error-message {
          color: #d93025;
          font-size: 0.85rem;
          text-align: center;
          background: rgba(217, 48, 37, 0.1);
          padding: 0.8rem;
          border-radius: 10px;
        }

        .spin {
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default Login;
