import React from 'react';
import { Card, CardHeader, CardBody } from '../components/ui/Card';
import { Users, Briefcase, Award, TrendingUp, Calendar, Clock, Star, DollarSign, PieChart as PieChartIcon } from 'lucide-react';
import './Dashboard.css';

const meetings = [
  { id: 1, title: 'All Hands Company Meeting', time: '10:00 AM - 11:30 AM', date: 'Today', type: 'Company Wide', color: 'bg-brown-light text-primary' },
  { id: 2, title: 'Engineering Sync', time: '2:00 PM - 3:00 PM', date: 'Today', type: 'Department', color: 'bg-purple-light text-purple' },
  { id: 3, title: 'Q3 Product Roadmap Review', time: '1:00 PM - 2:30 PM', date: 'Tomorrow', type: 'Leadership', color: 'bg-orange-light text-warning' }
];

const taskTypes = [
  { type: 'Development', percentage: 45, color: '#2563eb' },
  { type: 'Design', percentage: 25, color: '#8a3ffc' },
  { type: 'Marketing', percentage: 20, color: '#198038' },
  { type: 'Operations', percentage: 10, color: '#f1c21b' }
];

const payrollOverview = [
  { id: 1, department: 'Engineering', budget: '$1.2M', spent: '$950K', status: 'On Track', statusColor: 'success' },
  { id: 2, department: 'Sales', budget: '$800K', spent: '$700K', status: 'On Track', statusColor: 'success' },
  { id: 3, department: 'Marketing', budget: '$500K', spent: '$520K', status: 'Over Budget', statusColor: 'danger' },
  { id: 4, department: 'Design', budget: '$400K', spent: '$300K', status: 'Under Budget', statusColor: 'warning' }
];

export const Dashboard = () => {
  const [userName, setUserName] = React.useState('');

  React.useEffect(() => {
    const handleProfileUpdate = () => {
      const saved = localStorage.getItem('userProfileData');
      if (saved) {
        const data = JSON.parse(saved);
        if (data.name && data.name.trim() !== '') {
          setUserName(data.name.split(' ')[0]);
          return;
        }
      }
      const authSaved = localStorage.getItem('authUser');
      if (authSaved) {
        const authUser = JSON.parse(authSaved);
        if (authUser.name && authUser.name.trim() !== '') {
          setUserName(authUser.name.split(' ')[0]);
          return;
        }
      }
      setUserName('');
    };
    handleProfileUpdate();
    window.addEventListener('profileUpdated', handleProfileUpdate);
    window.addEventListener('storage', handleProfileUpdate);
    return () => {
      window.removeEventListener('profileUpdated', handleProfileUpdate);
      window.removeEventListener('storage', handleProfileUpdate);
    };
  }, []);

  return (
    <div className="dashboard animate-fade-in">
      <div className="dashboard-header">
        <div>
          <h1 className="text-xl">Welcome back{userName ? `, ${userName}` : ''}!</h1>
          <p className="text-muted">Here is what's happening in your workspace today.</p>
        </div>
      </div>
      
      {/* Top Stats */}
      <div className="stats-grid">
        <Card className="stat-card">
          <CardBody className="stat-card-body">
            <div className="stat-icon-wrapper bg-brown-light">
              <Users size={24} className="text-primary" />
            </div>
            <div className="stat-content">
              <p className="stat-label">Team Members</p>
              <h3 className="stat-value">12</h3>
            </div>
          </CardBody>
        </Card>
        
        <Card className="stat-card">
          <CardBody className="stat-card-body">
            <div className="stat-icon-wrapper bg-green-light">
              <Briefcase size={24} className="text-success" />
            </div>
            <div className="stat-content">
              <p className="stat-label">Open Projects</p>
              <h3 className="stat-value">4</h3>
            </div>
          </CardBody>
        </Card>
        
        <Card className="stat-card">
          <CardBody className="stat-card-body">
            <div className="stat-icon-wrapper bg-orange-light">
              <Award size={24} className="text-warning" />
            </div>
            <div className="stat-content">
              <p className="stat-label">Certifications</p>
              <h3 className="stat-value">3 Active</h3>
            </div>
          </CardBody>
        </Card>
        
        <Card className="stat-card">
          <CardBody className="stat-card-body">
            <div className="stat-icon-wrapper bg-purple-light">
              <TrendingUp size={24} className="text-purple" />
            </div>
            <div className="stat-content">
              <p className="stat-label">Productivity Score</p>
              <h3 className="stat-value">92%</h3>
            </div>
          </CardBody>
        </Card>
      </div>

      <div className="dashboard-grid">
        {/* Left Column */}
        <div className="dashboard-col-left">
          {/* Star Employee */}
          <Card className="star-employee-card">
            <div className="star-badge">
              <Star size={16} fill="currentColor" /> Employee of the Month
            </div>
            <CardBody className="star-employee-body">
              <div className="star-avatar">ES</div>
              <h3 className="star-name">Emily Stanton</h3>
              <p className="star-role">Senior UI Designer</p>
              <p className="star-desc">Recognized for delivering the new mobile app designs two weeks ahead of schedule and mentoring junior staff.</p>
              <button className="congratulate-btn">Congratulate</button>
            </CardBody>
          </Card>

          {/* Task Types */}
          <Card className="task-types-card">
            <CardHeader title="Task Distribution" icon={<PieChartIcon size={18}/>} />
            <CardBody>
              <div className="task-types-list">
                {taskTypes.map((task) => (
                  <div key={task.type} className="task-type-item">
                    <div className="task-type-info">
                      <span className="task-type-name">{task.type}</span>
                      <span className="task-type-pct">{task.percentage}%</span>
                    </div>
                    <div className="task-type-bar-bg">
                      <div 
                        className="task-type-bar-fill" 
                        style={{ width: `${task.percentage}%`, backgroundColor: task.color }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>
        </div>

        {/* Right Column */}
        <div className="dashboard-col-right">
          {/* Company Meetings */}
          <Card className="meetings-card">
            <CardHeader title="Upcoming Meetings" icon={<Calendar size={18}/>} />
            <CardBody>
              <ul className="meeting-list">
                {meetings.map(meeting => (
                  <li key={meeting.id} className="meeting-item">
                    <div className={`meeting-icon ${meeting.color}`}>
                      <Clock size={20} />
                    </div>
                    <div className="meeting-details">
                      <h4 className="meeting-title">{meeting.title}</h4>
                      <div className="meeting-meta">
                        <span>{meeting.date}</span>
                        <span className="dot-sep">•</span>
                        <span>{meeting.time}</span>
                        <span className="dot-sep">•</span>
                        <span className="meeting-type">{meeting.type}</span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </CardBody>
          </Card>

          {/* Payroll / Salary Hierarchy */}
          <Card className="payroll-card">
            <CardHeader title="Payroll Overview" icon={<DollarSign size={18}/>} />
            <CardBody>
              <div className="table-responsive">
                <table className="payroll-table">
                  <thead>
                    <tr>
                      <th>Department</th>
                      <th>Allocated Budget</th>
                      <th>Spent (YTD)</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {payrollOverview.map(item => (
                      <tr key={item.id}>
                        <td className="font-medium">{item.department}</td>
                        <td>{item.budget}</td>
                        <td>{item.spent}</td>
                        <td>
                          <span className={`status-pill status-${item.statusColor}`}>
                            {item.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
};
