import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { api, getAuthToken, removeAuthToken } from '../../api';
import { 
  LayoutDashboard, 
  Users, 
  User,
  UserCheck,
  Grid,
  X,
  Box,
  Heart,
  Briefcase,
  TrendingUp,
  Award,
  BookOpen,
  Calendar,
  Layers,
  MapPin,
  MessageSquare,
  Users as UsersIcon,
  LogOut,
  Gift,
  PieChart,
  Lightbulb,
  Bell,
  ShieldAlert
} from 'lucide-react';
import './Sidebar.css';

const employeeNavItems = [
  { path: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
  { path: '/profile', label: 'My Profile', icon: <Users size={20} /> },
  { path: '/availability', label: 'Availability', icon: <UserCheck size={20} /> },
];

const employeeMoreModules = [
  { path: '/opportunities', label: 'Internal Opportunity Marketplace', icon: <Briefcase size={24} /> },
  { path: '/assets', label: 'Asset Management', icon: <Box size={24} /> },
  { path: '/certs', label: 'Certifications', icon: <Award size={24} /> },
  { path: '/training', label: 'Training', icon: <TrendingUp size={24} /> },
  { path: '/recognition', label: 'Recognition', icon: <Heart size={24} /> },
  { path: '/knowledge', label: 'Knowledge Sharing', icon: <BookOpen size={24} /> },
  { path: '/mood', label: 'Mood Check', icon: <MessageSquare size={24} /> },
  { path: '/timeline', label: 'Timeline', icon: <Layers size={24} /> },
  { path: '/schedule', label: 'Shift Schedule', icon: <Calendar size={24} /> },
  { path: '/seats', label: 'Seat Information', icon: <MapPin size={24} /> },
  { path: '/ideas', label: 'Ideas Portal', icon: <Lightbulb size={24} /> },
  { path: '/visitors', label: 'Visitor Management', icon: <UsersIcon size={24} /> },
];

const managerNavItems = [
  { path: '/manager/dashboard', label: 'Manager Dashboard', icon: <LayoutDashboard size={20} /> },
  { path: '/manager/employees', label: 'Employee Management', icon: <Users size={20} /> },
  { path: '/manager/skills', label: 'Skill Inventory', icon: <Award size={20} /> },
];

const managerMoreModules = [
  { path: '/manager/availability', label: 'Availability Engine', icon: <UserCheck size={24} /> },
  { path: '/manager/opportunities', label: 'Opportunity Marketplace', icon: <Briefcase size={24} /> },
  { path: '/manager/backup-recs', label: 'Backup Employee Recs', icon: <UsersIcon size={24} /> },
  { path: '/manager/assets', label: 'Asset Management', icon: <Box size={24} /> },
  { path: '/manager/certs', label: 'Certification Tracker', icon: <Award size={24} /> },
  { path: '/manager/training', label: 'Training Recommendations', icon: <TrendingUp size={24} /> },
  { path: '/manager/recognition', label: 'Recognition Management', icon: <Heart size={24} /> },
  { path: '/manager/knowledge', label: 'Knowledge Portal', icon: <BookOpen size={24} /> },
  { path: '/manager/mood', label: 'Mood Analytics', icon: <MessageSquare size={24} /> },
  { path: '/manager/schedule', label: 'Shift Planner', icon: <Calendar size={24} /> },
  { path: '/manager/seats', label: 'Office Seat Management', icon: <MapPin size={24} /> },
  { path: '/manager/ideas', label: 'Employee Ideas', icon: <Lightbulb size={24} /> },
  { path: '/manager/visitors', label: 'Visitor Management', icon: <UsersIcon size={24} /> },
  { path: '/manager/analytics', label: 'Analytics Dashboard', icon: <PieChart size={24} /> },
];

export const Sidebar = ({ userRole }) => {
  const [isMoreModalOpen, setIsMoreModalOpen] = useState(false);
  const [isExitModalOpen, setIsExitModalOpen] = useState(false);
  const [exitState, setExitState] = useState(null);
  const [profileData, setProfileData] = useState(() => {
    const saved = localStorage.getItem('userProfileData');
    return saved ? JSON.parse(saved) : null;
  });
  const [authUser, setAuthUser] = useState(() => {
    const saved = localStorage.getItem('authUser');
    return saved ? JSON.parse(saved) : null;
  });
  const navigate = useNavigate();

  useEffect(() => {
    const syncFromStorage = () => {
      const savedProfile = localStorage.getItem('userProfileData');
      setProfileData(savedProfile ? JSON.parse(savedProfile) : null);
      const savedAuth = localStorage.getItem('authUser');
      setAuthUser(savedAuth ? JSON.parse(savedAuth) : null);
    };

    const loadProfileFromApi = async () => {
      if (!getAuthToken()) return;
      try {
        const data = await api.profile.get();
        if (data && Object.keys(data).length > 0) {
          setProfileData(data);
          localStorage.setItem('userProfileData', JSON.stringify(data));
        }
      } catch {
        // Keep current cached/empty state if request fails
      }
    };

    loadProfileFromApi();
    window.addEventListener('profileUpdated', syncFromStorage);
    window.addEventListener('storage', syncFromStorage);
    return () => {
      window.removeEventListener('profileUpdated', syncFromStorage);
      window.removeEventListener('storage', syncFromStorage);
    };
  }, []);

  const clearSessionAndRedirect = () => {
    removeAuthToken();
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userRole');
    localStorage.removeItem('isProfileComplete');
    localStorage.removeItem('userProfileData');
    localStorage.removeItem('authUser');
    window.location.href = '/login';
  };

  const handleLeave = () => {
    setIsExitModalOpen(false);
    clearSessionAndRedirect();
  };

  const handleExit = () => {
    setExitState('thankyou');
    setTimeout(() => {
      setExitState(null);
      setIsExitModalOpen(false);
      clearSessionAndRedirect();
    }, 2000);
  };

  const isManager = userRole === 'Manager';
  const activeNavItems = isManager ? managerNavItems : employeeNavItems;
  const activeMoreModules = isManager ? managerMoreModules : employeeMoreModules;

  const handleModuleClick = (path) => {
    setIsMoreModalOpen(false);
    navigate(path);
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="logo-container">
          <div className="logo-icon">SW</div>
          <span className="logo-text">Smart Workforce</span>
        </div>
      </div>
      
      <nav className="sidebar-nav">
        {activeNavItems.map((item) => (
          <NavLink 
            key={item.path} 
            to={item.path}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            {item.icon}
            <span className="nav-label">{item.label}</span>
          </NavLink>
        ))}
        
        <button className="nav-item more-modules-btn" onClick={() => setIsMoreModalOpen(true)}>
          <Layers size={20} />
          <span className="nav-label">{isManager ? 'Manager Hub' : 'Workforce Hub'}</span>
        </button>

        {!isManager && (
          <button 
            onClick={() => setIsExitModalOpen(true)}
            className="nav-item"
            style={{ background: 'none', border: 'none', textAlign: 'left', cursor: 'pointer' }}
          >
            <LogOut size={20} />
            <span className="nav-label" style={{ fontWeight: '500' }}>Leave & Exit</span>
          </button>
        )}

        {isManager && (
          <button 
            onClick={() => setIsExitModalOpen(true)}
            className="nav-item"
            style={{ background: 'none', border: 'none', textAlign: 'left', cursor: 'pointer' }}
          >
            <LogOut size={20} />
            <span className="nav-label" style={{ fontWeight: '500' }}>Exit Management</span>
          </button>
        )}
      </nav>
      
      <div className="sidebar-footer">
        {(() => {
          const isLoggedIn = localStorage.getItem('isAuthenticated') === 'true';
          const displayName = isLoggedIn
            ? (profileData?.name?.trim() || authUser?.name?.trim() || '')
            : '';
          const displayRole = isLoggedIn
            ? (profileData?.role?.trim() || '')
            : '';
          const initials = displayName
            ? displayName.split(/\s+/).filter(Boolean).map(n => n[0]).join('').substring(0, 2).toUpperCase()
            : '';

          const avatarSrc = isLoggedIn ? (profileData?.pfp || authUser?.picture || '') : '';

          return (
            <div className="user-mini-profile" onClick={() => !isManager && navigate('/profile')}>
              {avatarSrc ? (
                <img src={avatarSrc} alt="Profile" className="avatar" style={{ objectFit: 'cover', padding: 0 }} />
              ) : (
                <div className="avatar">
                  {initials || <User size={18} />}
                </div>
              )}
              <div className="user-info">
                <p className="user-name">{displayName}</p>
                {displayRole && <p className="user-role">{displayRole}</p>}
              </div>
            </div>
          );
        })()}
      </div>

      {isMoreModalOpen && (
        <div className="modules-modal-overlay">
          <div className="modules-modal-content">
            <div className="modules-modal-header">
              <h2>{isManager ? 'Manager Features' : 'More Features'}</h2>
              <button className="icon-btn" onClick={() => setIsMoreModalOpen(false)}>
                <X size={24} />
              </button>
            </div>
            <div className="modules-grid">
              {activeMoreModules.map((mod, idx) => (
                <div key={idx} className="module-card" onClick={() => handleModuleClick(mod.path)}>
                  <div className="module-icon-wrapper">
                    {mod.icon}
                  </div>
                  <span className="module-name">{mod.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {isExitModalOpen && (
        <div className="modules-modal-overlay" style={{ display: 'flex', alignItems: 'center', justifyItems: 'center', zIndex: 1000, backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modules-modal-content" style={{ maxWidth: '400px', margin: '0 auto', textAlign: 'center', padding: '32px', backgroundColor: '#fff', borderRadius: '12px' }}>
            {exitState === 'thankyou' ? (
              <div className="thank-you-state animate-fade-in">
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px' }}>
                  <svg width="100%" height="auto" viewBox="0 0 300 140" style={{ maxWidth: '300px' }} fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g transform="translate(30, 0)">
                      {/* Heart top right */}
                      <path d="M220 15 C 220 10, 225 10, 230 15 L 225 22 L 220 15 Z" fill="#9fa6af"/>
                      
                      {/* Semicircle */}
                      <path d="M120 10 C 180 10, 205 60, 205 95 L 35 95 C 35 60, 60 10, 120 10 Z" fill="#dbeafe" />
                      
                      {/* Desk Base */}
                      <rect x="40" y="60" width="160" height="4" fill="#1d4ed8"/>
                      <rect x="40" y="66" width="160" height="4" fill="#1d4ed8"/>
                      
                      {/* Desk Left Cabinet */}
                      <rect x="45" y="70" width="40" height="25" fill="#1d4ed8" stroke="#fff" strokeWidth="1.5" />
                      <line x1="45" y1="78" x2="85" y2="78" stroke="#fff" strokeWidth="1.5" />
                      <line x1="45" y1="86" x2="85" y2="86" stroke="#fff" strokeWidth="1.5" />
                      <line x1="55" y1="74" x2="75" y2="74" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
                      <line x1="55" y1="82" x2="75" y2="82" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
                      
                      {/* Desk Right Cabinet */}
                      <rect x="155" y="70" width="40" height="25" fill="#1d4ed8" stroke="#fff" strokeWidth="1.5" />
                      <line x1="155" y1="78" x2="195" y2="78" stroke="#fff" strokeWidth="1.5" />
                      <line x1="155" y1="86" x2="195" y2="86" stroke="#fff" strokeWidth="1.5" />
                      <line x1="165" y1="74" x2="185" y2="74" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
                      <line x1="165" y1="82" x2="185" y2="82" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
                      
                      {/* Monitor/Lamp Left */}
                      <path d="M70 60 L 70 55 C 70 50, 85 50, 85 55 L 85 60" fill="none" stroke="#1d4ed8" strokeWidth="2" />
                      <circle cx="85" cy="55" r="4" fill="#1d4ed8" />
                      <rect x="55" y="50" width="10" height="10" fill="#1d4ed8" />

                      {/* Plant Right */}
                      <rect x="175" y="55" width="10" height="10" fill="#1d4ed8" />
                      <path d="M180 55 C 170 40, 185 30, 180 55" fill="none" stroke="#1d4ed8" strokeWidth="2" />
                      <path d="M180 55 C 195 40, 190 35, 180 55" fill="none" stroke="#1d4ed8" strokeWidth="2" />
                      
                      {/* Chair */}
                      <path d="M100 45 C 100 40, 105 35, 110 35 L 125 35 C 130 35, 135 40, 135 45 L 138 75 L 97 75 Z" fill="#1d4ed8" stroke="#fff" strokeWidth="1.5"/>
                      <rect x="115" y="75" width="5" height="20" fill="#1d4ed8" />
                      <line x1="105" y1="95" x2="130" y2="95" stroke="#1d4ed8" strokeWidth="3" strokeLinecap="round" />
                      
                      {/* Text */}
                      <text x="120" y="125" fontSize="24" fontFamily="sans-serif" fontWeight="900" fill="#1d4ed8" textAnchor="middle" letterSpacing="2">SMARTWORKFORCE</text>
                    </g>
                  </svg>
                </div>
                <h2 style={{ color: '#1e40af', marginBottom: '8px' }}>Thank you</h2>
                <p style={{ color: '#666' }}>for working with us.</p>
              </div>
            ) : (
              <div className="exit-options animate-fade-in">
                <h2 style={{ marginBottom: '24px', color: '#333' }}>Leave or Exit?</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <button onClick={handleLeave} style={{ padding: '14px', backgroundColor: '#f5f5f5', color: '#333', border: '1px solid #ddd', borderRadius: '8px', cursor: 'pointer', fontSize: '1rem', fontWeight: 'bold', transition: 'background 0.2s' }}>
                    Leave (Log out)
                  </button>
                  <button onClick={handleExit} style={{ padding: '14px', backgroundColor: '#a52a2a', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '1rem', fontWeight: 'bold', transition: 'background 0.2s' }}>
                    Exit completely (Delete account)
                  </button>
                  <button onClick={() => setIsExitModalOpen(false)} style={{ padding: '10px', background: 'none', border: 'none', color: '#888', cursor: 'pointer', marginTop: '4px', textDecoration: 'underline' }}>
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </aside>
  );
};
