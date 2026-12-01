import React, { useState, useRef, useEffect } from 'react';
import { Bell, Search, Menu, BookOpen, Award, Megaphone, Briefcase, Check, X } from 'lucide-react';
import './Navbar.css';

const MOCK_NOTIFICATIONS = [
  {
    id: 1,
    type: 'training',
    title: 'Training Reminder',
    message: 'Data Security Essentials is due in 3 days.',
    time: '2 hours ago',
    unread: true,
    icon: <BookOpen size={16} />
  },
  {
    id: 2,
    type: 'certification',
    title: 'Certification Expiry',
    message: 'AWS Cloud Practitioner expires on Aug 15.',
    time: 'Yesterday',
    unread: true,
    icon: <Award size={16} />
  },
  {
    id: 3,
    type: 'announcement',
    title: 'Manager Announcement',
    message: 'Townhall meeting moved to 3 PM this Friday.',
    time: 'Yesterday',
    unread: true,
    icon: <Megaphone size={16} />
  },
  {
    id: 4,
    type: 'project',
    title: 'Project Update',
    message: 'You have been assigned to Project Phoenix.',
    time: '2 days ago',
    icon: <Briefcase size={16} />
  },
  {
    id: 5,
    type: 'training',
    title: 'New Course Available',
    message: 'Advanced React Patterns is now available.',
    time: '3 days ago',
    unread: false,
    icon: <BookOpen size={16} />
  },
  {
    id: 6,
    type: 'announcement',
    title: 'Holiday Schedule',
    message: 'Office closed next Monday for public holiday.',
    time: '4 days ago',
    unread: false,
    icon: <Megaphone size={16} />
  },
  {
    id: 7,
    type: 'project',
    title: 'Task Assigned',
    message: 'You have a new task assigned in Project Phoenix.',
    time: '4 days ago',
    unread: false,
    icon: <Briefcase size={16} />
  },
  {
    id: 8,
    type: 'certification',
    title: 'Certification Passed',
    message: 'Congratulations! You passed AWS Solutions Architect.',
    time: '1 week ago',
    unread: false,
    icon: <Award size={16} />
  }
];

const MOCK_SEARCH_RESULTS = [
  { id: 1, type: 'Employee', title: 'Alice Smith', subtitle: 'Frontend Developer' },
  { id: 2, type: 'Skill', title: 'React Performance', subtitle: 'Training Module' },
  { id: 3, type: 'Project', title: 'Project Phoenix', subtitle: 'Active - Engineering' }
];

export const Navbar = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);
  const dropdownRef = useRef(null);
  const searchRef = useRef(null);

  const unreadCount = notifications.filter(n => n.unread).length;

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleMarkAllRead = () => {
    setNotifications([]);
  };

  const handleRemoveNotification = (e, id) => {
    e.stopPropagation();
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const getNotificationColor = (type) => {
    switch (type) {
      case 'training': return 'var(--color-primary)';
      case 'certification': return 'var(--status-warning)';
      case 'announcement': return 'var(--status-info)';
      case 'project': return 'var(--status-success)';
      default: return 'var(--text-secondary)';
    }
  };

  return (
    <header className="navbar">
      <div className="navbar-left">
        <button className="icon-btn mobile-menu-btn">
          <Menu size={20} />
        </button>
        <h2 className="page-title">Smart Workforce</h2>
      </div>
      
      <div className="navbar-right">
        <div className="search-container" ref={searchRef}>
          <Search size={16} className="search-icon" />
          <input 
            type="text" 
            placeholder="Search employees, skills, projects..." 
            className="search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setIsSearchFocused(true)}
          />
          {isSearchFocused && searchQuery.length > 0 && (
            <div className="search-dropdown animate-fade-in">
              <div className="dropdown-header">
                <h3 className="m-0 text-sm font-bold text-secondary">Search Results</h3>
              </div>
              <div className="dropdown-body">
                {MOCK_SEARCH_RESULTS.filter(res => 
                  res.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                  res.type.toLowerCase().includes(searchQuery.toLowerCase())
                ).length > 0 ? (
                  MOCK_SEARCH_RESULTS.filter(res => 
                    res.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                    res.type.toLowerCase().includes(searchQuery.toLowerCase())
                  ).map(result => (
                    <div key={result.id} className="search-result-item cursor-pointer hover-bg-surface-hover p-sm border-b border-light transition flex justify-between items-center">
                      <div>
                        <div className="text-sm font-bold">{result.title}</div>
                        <div className="text-xs text-secondary">{result.subtitle}</div>
                      </div>
                      <span className="text-xs rounded px-sm py-xs uppercase font-bold" style={{ backgroundColor: 'rgba(37, 99, 235, 0.1)', color: 'var(--color-primary)' }}>{result.type}</span>
                    </div>
                  ))
                ) : (
                  <div className="p-md text-center text-secondary text-sm">
                    No results found for "{searchQuery}"
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
        
        <div className="notification-wrapper" ref={dropdownRef}>
          <button 
            className={`icon-btn notification-btn ${isDropdownOpen ? 'active' : ''}`}
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          >
            <Bell size={20} />
            {unreadCount > 0 && <span className="notification-badge">{unreadCount}</span>}
          </button>

          {isDropdownOpen && (
            <div className={`notification-dropdown animate-fade-in ${isExpanded ? 'expanded' : ''}`}>
              <div className="dropdown-header">
                <h3 className="m-0 text-md">Notifications</h3>
                {notifications.length > 0 && (
                  <button className="btn-link text-xs" onClick={handleMarkAllRead}>
                    <Check size={12} className="mr-xs inline" /> Clear all
                  </button>
                )}
              </div>
              
              <div className="dropdown-body">
                {notifications.length === 0 ? (
                  <div className="empty-notifications">
                    <Bell size={32} className="opacity-20 mb-sm" />
                    <p className="m-0">You're all caught up!</p>
                  </div>
                ) : (
                  notifications.map(notif => (
                    <div key={notif.id} className={`notification-item ${notif.unread ? 'unread' : ''}`}>
                      <div 
                        className="notification-icon-wrapper"
                        style={{ color: getNotificationColor(notif.type), backgroundColor: `${getNotificationColor(notif.type)}20` }}
                      >
                        {notif.icon}
                      </div>
                      <div className="notification-content">
                        <h4 className="notification-title">{notif.title}</h4>
                        <p className="notification-message">{notif.message}</p>
                        <span className="notification-time">{notif.time}</span>
                      </div>
                      <button 
                        className="notification-close-btn"
                        onClick={(e) => handleRemoveNotification(e, notif.id)}
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ))
                )}
              </div>
              <div className="dropdown-footer">
                <button 
                  className="btn-link text-sm w-full text-center p-sm"
                  onClick={() => setIsExpanded(!isExpanded)}
                >
                  {isExpanded ? 'Show Less' : 'View All Notifications'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
