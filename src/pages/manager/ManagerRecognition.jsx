import React, { useState } from 'react';
import { Award, Star, TrendingUp, Gift, MessageSquare, ChevronRight, Trophy, Zap, Heart } from 'lucide-react';
import { Card, CardHeader, CardBody } from '../../components/ui/Card';
import './ManagerRecognition.css';

// Mock Data
const mockEmployees = [
  { id: 101, name: 'Alice Smith', role: 'Frontend Developer', avatar: 'AS' },
  { id: 102, name: 'Bob Johnson', role: 'Backend Developer', avatar: 'BJ' },
  { id: 103, name: 'Charlie Davis', role: 'UX Designer', avatar: 'CD' },
  { id: 104, name: 'Diana Evans', role: 'Product Manager', avatar: 'DE' },
  { id: 105, name: 'Ethan Foster', role: 'QA Engineer', avatar: 'EF' }
];


const initialLeaderboard = [
  { rank: 1, name: 'Alice Smith', points: 450, trend: 'up' },
  { rank: 2, name: 'Diana Evans', points: 380, trend: 'same' },
  { rank: 3, name: 'Bob Johnson', points: 310, trend: 'down' },
  { rank: 4, name: 'Ethan Foster', points: 220, trend: 'up' },
  { rank: 5, name: 'Charlie Davis', points: 150, trend: 'same' }
];

const initialFeed = [
  { id: 1, recipient: 'Alice Smith', award: 'Star Performer', points: 100, message: 'Incredible work on the frontend architecture rewrite!', time: '2 hours ago' },
  { id: 2, recipient: 'Ethan Foster', award: 'Team Player', points: 50, message: 'Thanks for helping QA the weekend release.', time: '1 day ago' },
  { id: 3, recipient: 'Diana Evans', award: 'Innovator', points: 75, message: 'Great product strategy presentation.', time: '3 days ago' }
];

export const ManagerRecognition = () => {
  const awardTypes = [
    { id: 'star', name: 'Star Performer', points: 100, color: '#F57F17', bgColor: 'rgba(245, 127, 23, 0.15)' },
    { id: 'team', name: 'Team Player', points: 50, color: '#D84315', bgColor: 'rgba(216, 67, 21, 0.15)' },
    { id: 'innovator', name: 'Innovator', points: 75, color: '#2563EB', bgColor: 'rgba(37, 99, 235, 0.15)' }
  ];

  const [leaderboard] = useState(initialLeaderboard);
  const [feed, setFeed] = useState(initialFeed);
  
  // Form State
  const [selectedEmp, setSelectedEmp] = useState('');
  const [selectedAward, setSelectedAward] = useState(awardTypes[0]);
  const [message, setMessage] = useState('');

  const handleAwardSubmit = (e) => {
    e.preventDefault();
    if (!selectedEmp || !message) return;

    const empName = mockEmployees.find(e => e.id === Number(selectedEmp)).name;
    
    const newAward = {
      id: Date.now(),
      recipient: empName,
      award: selectedAward.name,
      points: selectedAward.points,
      message,
      time: 'Just now'
    };

    setFeed([newAward, ...feed]);
    
    // Reset form
    setSelectedEmp('');
    setMessage('');
    setSelectedAward(awardTypes[0]);
    
    alert(`Successfully awarded ${empName} with ${selectedAward.name}!`);
  };

  const getTrophyColor = (rank) => {
    if (rank === 1) return '#FFD700'; // Gold
    if (rank === 2) return '#C0C0C0'; // Silver
    if (rank === 3) return '#CD7F32'; // Bronze
    return 'var(--text-tertiary)';
  };

  return (
    <div className="manager-recognition-page fade-in">
      <div className="page-header mb-xl">
        <h1 className="text-3xl font-bold m-0 text-primary-color flex items-center gap-sm">
          <Award size={28} /> Recognition Management
        </h1>
        <p className="text-secondary mt-sm m-0">Award employees, distribute points, and view the monthly leaderboard.</p>
      </div>

      <div className="recognition-grid">
        {/* Left Column: Award Form & Feed */}
        <div className="rec-left-col">
          <Card className="mb-xl">
            <CardHeader title="Award an Employee" />
            <CardBody>
              <form onSubmit={handleAwardSubmit}>
                <div className="form-group mb-lg">
                  <label className="form-label font-bold text-sm mb-xs block">Select Employee</label>
                  <select 
                    className="form-control"
                    value={selectedEmp}
                    onChange={(e) => setSelectedEmp(e.target.value)}
                    required
                  >
                    <option value="">-- Choose Team Member --</option>
                    {mockEmployees.map(emp => (
                      <option key={emp.id} value={emp.id}>{emp.name} ({emp.role})</option>
                    ))}
                  </select>
                </div>

                <div className="form-group mb-lg">
                  <label className="form-label font-bold text-sm mb-sm block">Select Award Type</label>
                  <div className="award-types-grid">
                    {awardTypes.map(award => (
                      <div 
                        key={award.id}
                        className={`award-type-card ${selectedAward.id === award.id ? 'selected' : ''}`}
                        onClick={() => setSelectedAward(award)}
                      >
                        <div className="award-icon-wrapper" style={{ backgroundColor: award.bgColor }}>
                          {award.id === 'star' && <Star size={24} strokeWidth={2} color={award.color} fill={award.color} />}
                          {award.id === 'team' && <Heart size={24} strokeWidth={2} color={award.color} fill={award.color} />}
                          {award.id === 'innovator' && <Zap size={24} strokeWidth={2} color={award.color} fill={award.color} />}
                        </div>
                        <h4 className="m-0 text-sm font-bold mt-sm">{award.name}</h4>
                        <p className="m-0 text-xs text-secondary">+{award.points} pts</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="form-group mb-xl">
                  <label className="form-label font-bold text-sm mb-xs block">Recognition Message</label>
                  <textarea 
                    className="form-control" 
                    rows="3" 
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write a personalized message explaining why they are receiving this award..."
                    required
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary w-full flex items-center justify-center gap-xs">
                  <Gift size={18} /> Send Recognition & Points
                </button>
              </form>
            </CardBody>
          </Card>

          <h2 className="text-xl font-bold mb-md">Recent Awards Feed</h2>
          <div className="awards-feed">
            {feed.map(item => (
              <div key={item.id} className="feed-item">
                <div className="feed-icon bg-primary-light text-primary">
                  <MessageSquare size={16} />
                </div>
                <div className="feed-content">
                  <p className="m-0 text-sm">
                    <strong>You</strong> awarded <strong>{item.recipient}</strong> the 
                    <span className="font-bold text-primary-color ml-xs">{item.award}</span> badge!
                  </p>
                  <p className="m-0 text-sm text-secondary italic mt-xs">"{item.message}"</p>
                  <div className="flex items-center gap-md mt-sm text-xs text-tertiary">
                    <span>+{item.points} Points</span>
                    <span>•</span>
                    <span>{item.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Leaderboard */}
        <div className="rec-right-col">
          <Card className="leaderboard-card">
            <CardHeader 
              title={<span className="flex items-center gap-sm"><TrendingUp size={18}/> Monthly Leaderboard</span>} 
            />
            <CardBody className="p-0">
              <div className="leaderboard-list">
                {leaderboard.map(user => (
                  <div key={user.rank} className={`leaderboard-item ${user.rank <= 3 ? 'top-3' : ''}`}>
                    <div className="lb-rank">
                      {user.rank <= 3 ? (
                        <Trophy size={20} color={getTrophyColor(user.rank)} />
                      ) : (
                        <span className="text-secondary font-bold">{user.rank}</span>
                      )}
                    </div>
                    
                    <div className="lb-info">
                      <h4 className="m-0 text-md font-bold">{user.name}</h4>
                      <p className="m-0 text-xs text-secondary">{user.points} Total Points</p>
                    </div>

                    <div className="lb-trend">
                      <ChevronRight size={16} className="text-tertiary" />
                    </div>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
};
