import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Briefcase, User } from 'lucide-react';
import './Login.css';

export const RoleSelection = ({ onLogin }) => {
  const navigate = useNavigate();

  const handleSelectRole = (role) => {
    onLogin(role);
    const isProfileComplete = localStorage.getItem('isProfileComplete') === 'true';
    if (role === 'Employee') {
      if (!isProfileComplete) {
        navigate('/profile', { state: { openEditModal: true }, replace: true });
      } else {
        navigate('/dashboard', { replace: true });
      }
    } else {
      navigate('/manager/dashboard', { replace: true });
    }
  };

  return (
    <div className="login-page">
      <div className="login-overlay"></div>
      
      <div className="role-selection-container animate-slide-up">
        <div className="login-header">
          <h1 className="text-3xl font-bold text-white mb-xs" style={{ textShadow: '0 2px 4px rgba(0,0,0,0.6)' }}>Select Your Workspace</h1>
          <p className="text-md" style={{ color: '#f0f0f0', textShadow: '0 1px 3px rgba(0,0,0,0.6)' }}>Choose how you want to log in to Smart Workforce</p>
        </div>

        <div className="login-options">
          <button 
            className="login-card employee-card hover-lift"
            onClick={() => handleSelectRole('Employee')}
          >
            <div className="login-icon-wrapper" style={{ backgroundColor: 'rgba(37, 99, 235, 0.1)', color: '#2563eb' }}>
              <User size={32} />
            </div>
            <h2 className="text-xl font-bold mt-md" style={{ color: '#2563eb' }}>Login as Employee</h2>
            <p className="text-sm text-secondary mt-xs text-center">
              Access your profile, check availability, apply for opportunities, and manage your assets.
            </p>
          </button>

          <button 
            className="login-card manager-card hover-lift"
            onClick={() => handleSelectRole('Manager')}
          >
            <div className="login-icon-wrapper" style={{ backgroundColor: 'rgba(37, 99, 235, 0.1)', color: '#2563eb' }}>
              <Briefcase size={32} />
            </div>
            <h2 className="text-xl font-bold mt-md" style={{ color: '#2563eb' }}>Login as Manager</h2>
            <p className="text-sm text-secondary mt-xs text-center">
              Manage team availability, review applications, assign assets, and view analytics.
            </p>
          </button>
        </div>
      </div>
    </div>
  );
};
