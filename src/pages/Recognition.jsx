import React, { useState, useEffect, useMemo } from 'react';
import { Card, CardHeader, CardBody } from '../components/ui/Card';
import { Timeline, TimelineItem } from '../components/ui/Timeline';
import { Award, Star, Trophy, Heart, ThumbsUp, Medal, Gift, X } from 'lucide-react';
import './Recognition.css';

const MOCK_AWARDS = [
  {
    id: 1,
    title: 'Employee of the Month',
    date: 'Dec 2025',
    description: 'Awarded for outstanding contribution to the Q4 release.',
    icon: <Trophy size={40} color="#b8860b" strokeWidth={2.5} />,
    color: 'gold'
  },
  {
    id: 2,
    title: 'Innovation Champion',
    date: 'Aug 2025',
    description: 'Recognized for proposing the new micro-frontend architecture.',
    icon: <Star size={40} color="#696969" strokeWidth={2.5} />,
    color: 'silver'
  },
  {
    id: 3,
    title: 'Team Player Award',
    date: 'Mar 2024',
    description: 'For exceptional mentorship and support during the onboarding of new hires.',
    icon: <Heart size={40} color="#a0522d" strokeWidth={2.5} />,
    color: 'bronze'
  }
];

const MOCK_HISTORY = [
  {
    id: 101,
    title: 'Shoutout from Sarah Jenkins',
    date: 'Jan 15, 2026',
    description: '"Thanks for staying late to help me debug the checkout service issue!"',
    icon: <ThumbsUp size={16} />
  },
  {
    id: 102,
    title: 'Spot Bonus Received',
    date: 'Dec 20, 2025',
    description: 'Received a $500 spot bonus for the successful launch of Project Apollo.',
    icon: <Gift size={16} />
  },
  {
    id: 103,
    title: 'Shoutout given to Mike Ross',
    date: 'Nov 05, 2025',
    description: '"Great job on the new analytics dashboard design!"',
    icon: <ThumbsUp size={16} />
  },
  {
    id: 104,
    title: '5 Year Work Anniversary',
    date: 'Jun 10, 2025',
    description: 'Celebrated 5 years of excellence at Smart Workforce.',
    icon: <Award size={16} />,
    isLast: true
  }
];

const MOCK_LEADERBOARD = [
  { rank: 1, name: 'Alice Chen', role: 'Product Manager', points: 2450, isMe: false },
  { rank: 2, name: 'Bob Smith', role: 'DevOps Engineer', points: 2100, isMe: false },
  { rank: 3, name: 'John Doe', role: 'Senior Software Engineer', points: 1850, isMe: true },
  { rank: 4, name: 'Sarah Jenkins', role: 'UX Designer', points: 1600, isMe: false },
  { rank: 5, name: 'Mike Ross', role: 'Frontend Developer', points: 1450, isMe: false },
];

const getCurrentUserInfo = () => {
  let profileData = null;
  let authUser = null;
  try {
    const savedProfile = localStorage.getItem('userProfileData');
    profileData = savedProfile ? JSON.parse(savedProfile) : null;
  } catch {
    profileData = null;
  }
  try {
    const savedAuth = localStorage.getItem('authUser');
    authUser = savedAuth ? JSON.parse(savedAuth) : null;
  } catch {
    authUser = null;
  }

  const name = profileData?.name?.trim() || authUser?.name?.trim() || 'You';
  const role = profileData?.role?.trim() || localStorage.getItem('userRole') || 'Employee';
  return { name, role };
};

export const Recognition = () => {
  const [activeTab, setActiveTab] = useState('awards');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [shoutoutData, setShoutoutData] = useState({ recipient: '', message: '' });
  const [currentUser, setCurrentUser] = useState(getCurrentUserInfo);

  useEffect(() => {
    const syncUser = () => setCurrentUser(getCurrentUserInfo());
    window.addEventListener('profileUpdated', syncUser);
    window.addEventListener('storage', syncUser);
    return () => {
      window.removeEventListener('profileUpdated', syncUser);
      window.removeEventListener('storage', syncUser);
    };
  }, []);

  const leaderboard = useMemo(
    () =>
      MOCK_LEADERBOARD.map((entry) =>
        entry.isMe ? { ...entry, name: currentUser.name, role: currentUser.role } : entry
      ),
    [currentUser]
  );

  const handleShoutoutSubmit = (e) => {
    e.preventDefault();
    alert(`Shoutout sent to ${shoutoutData.recipient}!\nMessage: "${shoutoutData.message}"`);
    setIsModalOpen(false);
    setShoutoutData({ recipient: '', message: '' });
  };

  return (
    <div className="recognition-page animate-fade-in">
      <div className="page-header mb-xl flex-between">
        <div>
          <h1 className="text-2xl font-bold text-primary-color m-0">Recognition & Rewards</h1>
          <p className="text-secondary mt-sm">Celebrate achievements, track your recognition history, and see the leaderboard.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
          <ThumbsUp size={16} /> Give a Shoutout
        </button>
      </div>

      <div className="recognition-tabs mb-lg">
        <button 
          className={`recognition-tab-btn ${activeTab === 'awards' ? 'active' : ''}`}
          onClick={() => setActiveTab('awards')}
        >
          <Award size={18} /> My Awards
        </button>
        <button 
          className={`recognition-tab-btn ${activeTab === 'history' ? 'active' : ''}`}
          onClick={() => setActiveTab('history')}
        >
          <TimelineItemIcon size={18} /> History
        </button>
        <button 
          className={`recognition-tab-btn ${activeTab === 'leaderboard' ? 'active' : ''}`}
          onClick={() => setActiveTab('leaderboard')}
        >
          <Medal size={18} /> Leaderboard
        </button>
      </div>

      <div className="recognition-content">
        {activeTab === 'awards' && (
          <div className="tab-pane-content animate-fade-in">
            <div className="awards-grid">
              {MOCK_AWARDS.map(award => (
                <div key={award.id} className={`award-card award-${award.color}`}>
                  <div className="award-icon-wrapper" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontSize: '2rem' }}>
                    {award.id === 1 && <>🏆 <Trophy size={40} color="#b8860b" fill="#b8860b" strokeWidth={2} /></>}
                    {award.id === 2 && <>🏆 <Trophy size={40} color="#696969" fill="#696969" strokeWidth={2} /></>}
                    {award.id === 3 && <>🏆 <Trophy size={40} color="#a0522d" fill="#a0522d" strokeWidth={2} /></>}
                  </div>
                  <h3 className="award-title">{award.title}</h3>
                  <p className="award-date">{award.date}</p>
                  <p className="award-desc">{award.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'history' && (
          <div className="tab-pane-content animate-fade-in">
            <Card className="history-card">
              <CardHeader title="Recognition Timeline" />
              <CardBody>
                <div className="history-timeline-wrapper">
                  <Timeline>
                    {MOCK_HISTORY.map(item => (
                      <TimelineItem 
                        key={item.id}
                        title={item.title}
                        date={item.date}
                        description={item.description}
                        icon={item.icon}
                        isLast={item.isLast}
                      />
                    ))}
                  </Timeline>
                </div>
              </CardBody>
            </Card>
          </div>
        )}

        {activeTab === 'leaderboard' && (
          <div className="tab-pane-content animate-fade-in">
            <Card className="leaderboard-card">
              <CardHeader title="Top Performers (This Quarter)" subtitle="Based on received recognitions and shoutouts" />
              <CardBody className="p-0">
                <div className="leaderboard-list">
                  {leaderboard.map((user) => (
                    <div key={user.rank} className={`leaderboard-item ${user.isMe ? 'is-me' : ''}`}>
                      <div className="rank-badge">
                        {user.rank === 1 ? <Trophy size={20} className="text-gold" /> :
                         user.rank === 2 ? <Medal size={20} className="text-silver" /> :
                         user.rank === 3 ? <Medal size={20} className="text-bronze" /> :
                         `#${user.rank}`}
                      </div>
                      <div className="user-info">
                        <h4>{user.name} {user.isMe && <span className="me-badge">(You)</span>}</h4>
                        <p className="text-secondary text-sm">{user.role}</p>
                      </div>
                      <div className="user-points">
                        <span className="points-number">{user.points}</span>
                        <span className="points-label">pts</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardBody>
            </Card>
          </div>
        )}
      </div>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content shoutout-modal">
            <div className="modal-header">
              <h2>Give a Shoutout</h2>
              <button className="icon-btn" onClick={() => setIsModalOpen(false)}>
                <X size={24} />
              </button>
            </div>
            <form onSubmit={handleShoutoutSubmit} className="modal-body-plain" style={{ padding: '20px' }}>
              <div className="form-group mb-md">
                <label>Recipient Name</label>
                <input 
                  type="text" 
                  className="form-control" 
                  value={shoutoutData.recipient} 
                  onChange={e => setShoutoutData({...shoutoutData, recipient: e.target.value})} 
                  placeholder="e.g., Jane Smith" 
                  required 
                />
              </div>
              <div className="form-group mb-md">
                <label>Message</label>
                <textarea 
                  className="form-control" 
                  rows="4" 
                  value={shoutoutData.message} 
                  onChange={e => setShoutoutData({...shoutoutData, message: e.target.value})} 
                  placeholder="Tell them why they are awesome..." 
                  required 
                />
              </div>
              <div className="modal-footer mt-lg">
                <button type="button" className="btn btn-outline" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Send Shoutout</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// Helper component for icon
const TimelineItemIcon = ({ size }) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 8v4l3 3"/>
      <circle cx="12" cy="12" r="10"/>
    </svg>
  );
};
