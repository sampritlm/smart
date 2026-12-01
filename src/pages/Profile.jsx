import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardBody } from '../components/ui/Card';
import { useLocation } from 'react-router-dom';
import { Timeline, TimelineItem } from '../components/ui/Timeline';
import { Mail, Phone, MapPin, Briefcase, GraduationCap, Award, Star, AlertCircle, Globe, FileText, Download, FolderKanban, CheckCircle, Clock, Edit2, X, Plus, Trash2, Upload, User } from 'lucide-react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import { api } from '../api';
import './Profile.css';

export const Profile = () => {
  const location = useLocation();
  const readOnlyEmployee = location.state?.employee;

  const [currentStatus, setCurrentStatus] = useState(readOnlyEmployee?.status || 'Available');
  const [isEditModalOpen, setIsEditModalOpen] = useState(location.state?.openEditModal || false);
  const [editTab, setEditTab] = useState('basic');
  const [imgError, setImgError] = useState(false);

  const loadProfile = () => {
    if (readOnlyEmployee) {
      return {
        name: readOnlyEmployee.name || '',
        pfp: readOnlyEmployee.avatar || '',
        role: readOnlyEmployee.role || '',
        bio: readOnlyEmployee.bio || 'Employee bio and details...',
        email: readOnlyEmployee.email || '',
        phone: readOnlyEmployee.phone || '',
        location: readOnlyEmployee.location || '',
        emergencyContact: {
          name: 'N/A',
          phone: 'N/A'
        },
        preferences: [],
        skillData: readOnlyEmployee.skills?.map(s => ({ subject: s, A: 80, fullMark: 100 })) || [],
        skillTags: readOnlyEmployee.skills || [],
        languages: [],
        certifications: readOnlyEmployee.certs?.map((c, i) => ({ id: i, name: c, year: '2025', theme: 'primary' })) || [],
        documents: [],
        currentProject: {
          name: readOnlyEmployee.project || 'Unassigned',
          status: 'In Progress',
          description: 'Currently working on key deliverables for the department.',
          role: readOnlyEmployee.role || '',
          started: readOnlyEmployee.joinDate || ''
        },
        previousProjects: [],
        timeline: readOnlyEmployee.timeline?.map(t => ({ id: t.id, title: t.title, date: t.date, desc: t.description || '', icon: 'CheckCircle' })) || [],
        education: {
          degree: 'Bachelor of Science',
          school: 'University',
          period: '2016 - 2020'
        },
        goal: {
          title: 'Senior Position',
          status: 'On Track',
          progress: 60,
          missing: 'Leadership'
        }
      };
    }
    const saved = localStorage.getItem('userProfileData');
    if (saved) return JSON.parse(saved);
    return {
      name: '',
      pfp: '',
      role: '',
      bio: '',
      email: '',
      phone: '',
      location: '',
      emergencyContact: {
        name: '',
        phone: ''
      },
      preferences: [],
      skillData: [],
      skillTags: [],
      languages: [],
      certifications: [],
      documents: [],
      currentProject: {
        name: '',
        status: '',
        description: '',
        role: '',
        started: ''
      },
      previousProjects: [],
      timeline: [],
      education: {
        degree: '',
        school: '',
        period: ''
      },
      goal: {
        title: '',
        status: '',
        progress: 0,
        missing: ''
      }
    };
  };

  const [profileData, setProfileData] = useState(loadProfile());
  const [formData, setFormData] = useState(profileData);
  const [isLoading, setIsLoading] = useState(!readOnlyEmployee);

  useEffect(() => {
    if (!readOnlyEmployee) {
      const fetchProfile = async () => {
        try {
          const data = await api.profile.get();
          if (Object.keys(data).length > 0) {
            setProfileData(data);
            setFormData(data);
            localStorage.setItem('userProfileData', JSON.stringify(data));
            localStorage.setItem('isProfileComplete', 'true');
            window.dispatchEvent(new Event('profileUpdated'));
          } else {
            // Default empty profile fallback
            localStorage.removeItem('userProfileData');
            window.dispatchEvent(new Event('profileUpdated'));
            setProfileData(loadProfile());
            setFormData(loadProfile());
          }
        } catch (error) {
          console.error("Failed to load profile:", error);
          setProfileData(loadProfile());
          setFormData(loadProfile());
        } finally {
          setIsLoading(false);
        }
      };
      fetchProfile();
    }
  }, [readOnlyEmployee]);
  
  const handleSaveProfile = async (e) => {
    e.preventDefault();
    try {
      await api.profile.update(formData);
      setProfileData(formData);
      setImgError(false);
      localStorage.setItem('userProfileData', JSON.stringify(formData));
      localStorage.setItem('isProfileComplete', 'true');
      window.dispatchEvent(new Event('profileUpdated'));
      setIsEditModalOpen(false);
    } catch (error) {
      alert(error.message || "Failed to save profile");
    }
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const dataUrl = reader.result;
      if (typeof dataUrl !== 'string') return;

      const img = new Image();
      img.onload = () => {
        const maxSize = 400;
        let { width, height } = img;
        if (width > maxSize || height > maxSize) {
          if (width > height) {
            height = Math.round((height * maxSize) / width);
            width = maxSize;
          } else {
            width = Math.round((width * maxSize) / height);
            height = maxSize;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          setFormData((prev) => ({ ...prev, pfp: dataUrl }));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const compressed = canvas.toDataURL('image/jpeg', 0.8);
        setFormData((prev) => ({ ...prev, pfp: compressed }));
      };
      img.onerror = () => {
        setFormData((prev) => ({ ...prev, pfp: dataUrl }));
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  };
  
  const handleUploadDocument = (e) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    
    const newDocs = Array.from(files).map(file => {
      const sizeInMB = (file.size / (1024 * 1024)).toFixed(1);
      return {
        id: Date.now() + Math.random(),
        name: file.name,
        size: sizeInMB < 0.1 ? `${(file.size / 1024).toFixed(0)} KB` : `${sizeInMB} MB`,
        date: 'Just now',
        theme: file.name.endsWith('.pdf') ? 'red' : 'blue'
      };
    });
    setFormData({ ...formData, documents: [...formData.documents, ...newDocs] });
    e.target.value = ''; // Reset input
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Available': return { bg: 'rgba(25, 128, 56, 0.1)', text: 'var(--status-success)', dot: 'var(--status-success)' };
      case 'Busy': return { bg: 'rgba(218, 30, 40, 0.1)', text: 'var(--status-danger)', dot: 'var(--status-danger)' };
      case 'In a Meeting': return { bg: 'rgba(218, 30, 40, 0.1)', text: 'var(--status-danger)', dot: 'var(--status-danger)' };
      case 'Working from Home': return { bg: 'rgba(37, 99, 235, 0.1)', text: 'var(--color-primary)', dot: 'var(--color-primary)' };
      case 'On Leave': return { bg: 'rgba(141, 141, 141, 0.1)', text: '#525252', dot: '#525252' };
      default: return { bg: 'rgba(25, 128, 56, 0.1)', text: 'var(--status-success)', dot: 'var(--status-success)' };
    }
  };

  const renderIcon = (name, props) => {
    switch(name) {
      case 'Star': return <Star {...props} />;
      case 'Award': return <Award {...props} />;
      case 'Briefcase': return <Briefcase {...props} />;
      case 'Clock': return <Clock {...props} />;
      case 'MapPin': return <MapPin {...props} />;
      default: return <CheckCircle {...props} />;
    }
  };

  const statusStyle = getStatusColor(currentStatus);

  if (isLoading) {
    return <div className="p-xl text-center">Loading profile...</div>;
  }

  return (
    <div className="profile-page animate-fade-in">
      <div className="profile-header glass-panel">
        <div className="profile-banner"></div>
        <div className="profile-info-container">
          <div className="profile-avatar-large" style={{ overflow: 'hidden' }}>
            {profileData.pfp && !imgError ? (
              <img 
                src={profileData.pfp} 
                alt="Profile" 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                onError={() => setImgError(true)}
              />
            ) : (
              <User size={64} color="#9ca3af" />
            )}
          </div>
          <div className="profile-titles">
            <h1 className="profile-name">{profileData.name}</h1>
            <p className="profile-role">{profileData.role}</p>
            <div className="profile-status" style={{ backgroundColor: statusStyle.bg, color: statusStyle.text }}>
              <span className="status-dot" style={{ backgroundColor: statusStyle.dot }}></span>
              {readOnlyEmployee ? (
                <span className="status-text" style={{ padding: '0 8px', fontSize: '0.875rem', fontWeight: '500' }}>{currentStatus}</span>
              ) : (
                <select 
                  value={currentStatus} 
                  onChange={(e) => setCurrentStatus(e.target.value)}
                  className="status-select"
                  style={{ color: statusStyle.text }}
                >
                  <option value="Available">Available</option>
                  <option value="Busy">Busy</option>
                  <option value="In a Meeting">In a Meeting</option>
                  <option value="Working from Home">Working from Home</option>
                  <option value="On Leave">On Leave</option>
                </select>
              )}
            </div>
          </div>
          {!readOnlyEmployee && (
            <button className="edit-profile-btn" onClick={() => setIsEditModalOpen(true)}>
              <Edit2 size={16} /> Edit Profile
            </button>
          )}
        </div>
      </div>

      <div className="profile-grid">
        <div className="profile-column-left">
          <Card>
            <CardHeader title="About" />
            <CardBody className="about-content">
              <p className="about-bio text-secondary">{profileData.bio}</p>
              
              <div className="contact-info mb-md">
                <div className="contact-item"><Mail size={16} className="text-tertiary" /><span>{profileData.email}</span></div>
                <div className="contact-item"><Phone size={16} className="text-tertiary" /><span>{profileData.phone}</span></div>
                <div className="contact-item"><MapPin size={16} className="text-tertiary" /><span>{profileData.location}</span></div>
              </div>

              <div className="border-t pt-sm mb-md">
                <h4 className="text-sm text-secondary mb-sm mt-0 font-medium">Emergency Contact</h4>
                <div className="contact-info">
                  <div className="contact-item">
                    <AlertCircle size={16} className="text-error" />
                    <span>{profileData.emergencyContact.name} - {profileData.emergencyContact.phone}</span>
                  </div>
                </div>
              </div>

              <div className="border-t pt-sm">
                <h4 className="text-sm text-secondary mb-sm mt-0 font-medium">Work Preferences</h4>
                <div className="skill-tags">
                  {profileData.preferences.map(pref => (
                    <span key={pref.id} className="preference-tag">
                      {renderIcon(pref.icon, {size: 14})} {pref.text}
                    </span>
                  ))}
                </div>
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardHeader title="Skill Radar" subtitle="Technical & Soft Skills" />
            <CardBody>
              <div className="radar-chart-container">
                <ResponsiveContainer width="100%" height={300}>
                  <RadarChart cx="50%" cy="50%" outerRadius="70%" data={profileData.skillData}>
                    <PolarGrid stroke="#e0e0e0" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#525252', fontSize: 12 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                    <Radar name={profileData.name} dataKey="A" stroke="var(--color-primary)" fill="var(--color-primary)" fillOpacity={0.4} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
              <div className="skill-tags">
                {profileData.skillTags.map((tag, idx) => <span key={idx} className="skill-tag">{tag}</span>)}
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardHeader title="Languages & Certifications" />
            <CardBody>
              <div className="mb-md">
                <h4 className="text-sm text-secondary mb-sm mt-0 font-medium flex items-center gap-xs"><Globe size={16}/> Languages</h4>
                <div className="language-list flex flex-col gap-sm">
                  {profileData.languages.map(lang => (
                    <div key={lang.id} className="language-item grid grid-cols-[80px_1fr_80px] gap-sm items-center">
                      <span className="text-sm font-medium">{lang.name}</span>
                      <div className="progress-bar-container h-[6px]"><div className="progress-bar-fill" style={{width: `${lang.proficiency}%`}}></div></div>
                      <span className="text-xs text-tertiary text-right">{lang.level}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t pt-md">
                <h4 className="text-sm text-secondary mb-sm mt-0 font-medium flex items-center gap-xs"><Award size={16}/> Certifications</h4>
                <div className="cert-list">
                  {profileData.certifications.map(cert => (
                    <div key={cert.id} className="cert-item flex items-center justify-between p-sm border rounded mb-sm">
                      <div className="flex items-center gap-sm">
                        <div className={`icon-wrapper-xs bg-${cert.theme}-light text-${cert.theme === 'orange' ? 'warning' : 'primary'} w-8 h-8 rounded-full flex items-center justify-center`}><Award size={14}/></div>
                        <span className="text-sm font-medium">{cert.name}</span>
                      </div>
                      <span className="text-xs text-tertiary bg-gray-100 px-xs py-xs rounded">{cert.year}</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardHeader title="Documents" />
            <CardBody>
              <div className="document-list flex flex-col gap-sm">
                {profileData.documents.map(doc => (
                  <div key={doc.id} className="document-item border rounded p-sm flex items-center justify-between hover-bg-surface-hover transition cursor-pointer">
                    <div className="flex items-center gap-md">
                      <div className={`bg-${doc.theme}-light text-${doc.theme === 'red' ? 'error' : 'primary'} p-sm rounded-md`}><FileText size={20} /></div>
                      <div>
                        <h4 className="m-0 text-sm font-medium">{doc.name}</h4>
                        <p className="m-0 text-xs text-tertiary">{doc.size} &bull; {doc.date}</p>
                      </div>
                    </div>
                    <button className="icon-btn text-secondary hover-text-primary bg-transparent border-none cursor-pointer p-xs rounded hover-bg-gray"><Download size={18}/></button>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>
        </div>

        <div className="profile-column-right">
          <Card>
            <CardHeader title="Projects Portfolio" />
            <CardBody>
              <div className="mb-lg">
                <h4 className="text-md font-medium flex items-center gap-sm mb-md mt-0"><FolderKanban size={18} className="text-primary"/> Current Project</h4>
                <div className="project-card border rounded p-md bg-surface-hover shadow-sm transition">
                  <div className="flex justify-between items-start mb-sm">
                    <h5 className="m-0 text-lg font-semibold text-primary-color">{profileData.currentProject.name}</h5>
                    <span className="status-badge bg-green-light text-success px-sm py-xs text-xs rounded-full font-medium flex items-center gap-xs border border-green-200">
                      <div className="status-dot w-2 h-2"></div> {profileData.currentProject.status}
                    </span>
                  </div>
                  <p className="text-sm text-secondary mb-md leading-relaxed">{profileData.currentProject.description}</p>
                  <div className="flex justify-between items-center mt-sm pt-sm border-t">
                    <span className="text-xs font-medium bg-brown-light text-primary px-sm py-xs rounded">Role: {profileData.currentProject.role}</span>
                    <span className="text-xs text-tertiary flex items-center gap-xs"><Clock size={12}/> Started: {profileData.currentProject.started}</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-md font-medium flex items-center gap-sm mb-md mt-0"><CheckCircle size={18} className="text-secondary"/> Previous Projects</h4>
                <div className="project-list flex flex-col gap-sm">
                  {profileData.previousProjects.map(proj => (
                    <div key={proj.id} className={`project-item border rounded p-sm border-l-4 border-l-${proj.theme} hover-bg-surface-hover transition`}>
                      <div className="flex justify-between mb-xs">
                        <h5 className="m-0 text-md font-medium">{proj.name}</h5>
                        <span className="text-xs text-tertiary bg-gray-100 px-xs py-xs rounded">{proj.period}</span>
                      </div>
                      <p className="text-xs text-secondary m-0 mb-sm">{proj.description}</p>
                      <div className="skill-tags">
                        {proj.tags.map((tag, idx) => <span key={idx} className="skill-tag text-xs py-xs px-sm">{tag}</span>)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardHeader title="Professional Timeline" />
            <CardBody>
              <Timeline>
                {profileData.timeline.map(item => (
                  <TimelineItem 
                    key={item.id}
                    title={item.title}
                    date={item.date}
                    description={item.desc}
                    icon={renderIcon(item.icon, {size: 16})}
                    isLast={item.isLast}
                  />
                ))}
              </Timeline>
            </CardBody>
          </Card>

          <Card>
            <CardHeader title="Education & Goals" />
            <CardBody>
              <div className="education-item flex items-start gap-md mb-lg">
                <div className="icon-wrapper-sm bg-brown-light"><GraduationCap size={20} className="text-primary" /></div>
                <div>
                  <h4 className="m-0 text-primary-color font-medium">{profileData.education.degree}</h4>
                  <p className="text-sm text-secondary m-0">{profileData.education.school}</p>
                  <p className="text-xs text-tertiary mt-xs">{profileData.education.period}</p>
                </div>
              </div>
              
              <div className="goals-section mt-md pt-md border-t">
                <h4 className="text-md mb-sm">Current Career Goal</h4>
                <div className="goal-card">
                  <div className="goal-header flex justify-between items-center">
                    <span className="font-medium">{profileData.goal.title}</span>
                    <span className="text-xs bg-orange-light text-warning px-sm py-xs rounded">{profileData.goal.status}</span>
                  </div>
                  <div className="progress-bar-container mt-sm">
                    <div className="progress-bar-fill" style={{ width: `${profileData.goal.progress}%` }}></div>
                  </div>
                  <p className="text-xs text-secondary mt-sm">Missing skill: {profileData.goal.missing}</p>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>

      {isEditModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content profile-edit-modal tabbed-modal" style={{ width: '900px', maxWidth: '95vw', height: '80vh', display: 'flex', flexDirection: 'column' }}>
            <div className="modal-header">
              <h2>Edit Profile</h2>
              <button className="icon-btn" onClick={() => setIsEditModalOpen(false)}><X size={20} /></button>
            </div>
            
            <div className="modal-body-plain" style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
              <div className="modal-sidebar" style={{ width: '220px', borderRight: '1px solid var(--border-color)', padding: '20px 0', overflowY: 'auto', flexShrink: 0 }}>
                <div className="side-menu">
                  <button type="button" className={`side-menu-item ${editTab === 'basic' ? 'active' : ''}`} onClick={() => setEditTab('basic')}>Basic Info</button>
                  <button type="button" className={`side-menu-item ${editTab === 'skills' ? 'active' : ''}`} onClick={() => setEditTab('skills')}>Skills & Languages</button>
                  <button type="button" className={`side-menu-item ${editTab === 'projects' ? 'active' : ''}`} onClick={() => setEditTab('projects')}>Projects & Timeline</button>
                  <button type="button" className={`side-menu-item ${editTab === 'education' ? 'active' : ''}`} onClick={() => setEditTab('education')}>Education & Goals</button>
                  <button type="button" className={`side-menu-item ${editTab === 'documents' ? 'active' : ''}`} onClick={() => setEditTab('documents')}>Documents</button>
                </div>
              </div>
              
              <form onSubmit={handleSaveProfile} className="plain-content-area" style={{ flex: 1, padding: '20px', overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
                <div style={{ flex: 1 }}>
                  {editTab === 'basic' && (
                    <div className="tab-pane animate-fade-in">
                      <div className="grid grid-cols-3 gap-sm" style={{ marginBottom: '8px' }}>
                        <div className="form-group" style={{ margin: 0 }}><label>Name</label><input type="text" className="form-control" placeholder="Enter your full name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required /></div>
                        <div className="form-group" style={{ margin: 0 }}><label>Role</label><input type="text" className="form-control" placeholder="e.g. Software Engineer" value={formData.role} onChange={(e) => setFormData({...formData, role: e.target.value})} required /></div>
                        <div className="form-group" style={{ margin: 0 }}>
                          <label>Profile Picture</label>
                          <div className="flex items-center gap-sm">
                            <label className="btn btn-outline btn-sm cursor-pointer" style={{ margin: 0, padding: '4px 8px', fontSize: '12px' }}>
                              <span>Choose Photo</span>
                              <input 
                                type="file" 
                                accept="image/*"
                                style={{ display: 'none' }}
                                onChange={handlePhotoUpload} 
                              />
                            </label>
                            {formData.pfp && (
                              <div style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
                                <img src={formData.pfp} alt="Preview" style={{width: '32px', height: '32px', borderRadius: '50%', objectFit: 'cover', border: '1px solid var(--border-color)'}} />
                                <button type="button" className="icon-btn text-error" style={{ padding: 2 }} onClick={() => setFormData({...formData, pfp: ''})}>
                                  <Trash2 size={16} />
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="form-group" style={{ marginBottom: '8px' }}><label>Bio</label><textarea className="form-control" rows="1" placeholder="Tell us about yourself..." value={formData.bio} onChange={(e) => setFormData({...formData, bio: e.target.value})} required></textarea></div>
                      
                      <div className="grid grid-cols-3 gap-sm" style={{ marginBottom: '8px' }}>
                        <div className="form-group" style={{ margin: 0 }}><label>Email</label><input type="email" className="form-control" placeholder="your.email@example.com" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required /></div>
                        <div className="form-group" style={{ margin: 0 }}><label>Phone</label><input type="tel" className="form-control" placeholder="+1 (555) 000-0000" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} required /></div>
                        <div className="form-group" style={{ margin: 0 }}><label>Location</label><input type="text" className="form-control" placeholder="City, State" value={formData.location} onChange={(e) => setFormData({...formData, location: e.target.value})} required /></div>
                      </div>
                      
                      <div className="text-sm font-semibold text-secondary" style={{ marginTop: '8px', marginBottom: '8px' }}>Emergency Contact</div>
                      <div className="grid grid-cols-2 gap-sm" style={{ margin: 0 }}>
                        <div className="form-group" style={{ margin: 0 }}><label>Contact Name & Details</label><input type="text" className="form-control" placeholder="Emergency contact name" value={formData.emergencyContact.name} onChange={(e) => setFormData({...formData, emergencyContact: {...formData.emergencyContact, name: e.target.value}})} required /></div>
                        <div className="form-group" style={{ margin: 0 }}><label>Contact Phone</label><input type="text" className="form-control" placeholder="Emergency contact phone number" value={formData.emergencyContact.phone} onChange={(e) => setFormData({...formData, emergencyContact: {...formData.emergencyContact, phone: e.target.value}})} required /></div>
                      </div>
                    </div>
                  )}

                  {editTab === 'skills' && (
                    <div className="tab-pane animate-fade-in">
                      <div className="form-section">
                        <h3 className="tab-pane-title">Technical & Soft Skills (Radar Chart)</h3>
                        <div className="array-edit-list">
                          {formData.skillData.map((skill, index) => (
                            <div key={index} className="array-edit-item">
                              <input type="text" className="form-control" placeholder="Skill name" value={skill.subject} onChange={(e) => {
                                const newSkills = [...formData.skillData];
                                newSkills[index].subject = e.target.value;
                                setFormData({...formData, skillData: newSkills});
                              }} />
                              <input type="number" className="form-control w-24" value={skill.A} onChange={(e) => {
                                const newSkills = [...formData.skillData];
                                newSkills[index].A = Number(e.target.value);
                                setFormData({...formData, skillData: newSkills});
                              }} />
                              <button type="button" className="icon-btn text-error" onClick={() => {
                                const newSkills = formData.skillData.filter((_, i) => i !== index);
                                setFormData({...formData, skillData: newSkills});
                              }}>
                                <Trash2 size={16} />
                              </button>
                            </div>
                          ))}
                        </div>
                        <button type="button" className="btn btn-outline btn-sm mt-sm flex items-center gap-xs" onClick={() => {
                          setFormData({...formData, skillData: [...formData.skillData, { subject: '', A: 50, fullMark: 100 }]});
                        }}>
                          <Plus size={14} /> Add Skill
                        </button>

                        <h3 className="tab-pane-title mt-md">Skill Tags</h3>
                        <div className="form-group">
                          <label>Comma separated tags</label>
                          <input type="text" className="form-control" value={formData.skillTags.join(', ')} onChange={(e) => setFormData({...formData, skillTags: e.target.value.split(',').map(s => s.trim())})} />
                        </div>

                        <h3 className="tab-pane-title mt-md">Languages</h3>
                        <div className="array-edit-list">
                          {formData.languages.map((lang, index) => (
                            <div key={lang.id} className="array-edit-item">
                              <input type="text" className="form-control" placeholder="Language" value={lang.name} onChange={(e) => {
                                const newLangs = [...formData.languages];
                                newLangs[index].name = e.target.value;
                                setFormData({...formData, languages: newLangs});
                              }} />
                              <input type="text" className="form-control" placeholder="Level (e.g. Beginner)" value={lang.level} onChange={(e) => {
                                const newLangs = [...formData.languages];
                                newLangs[index].level = e.target.value;
                                setFormData({...formData, languages: newLangs});
                              }} />
                              <button type="button" className="icon-btn text-error" onClick={() => {
                                const newLangs = formData.languages.filter((_, i) => i !== index);
                                setFormData({...formData, languages: newLangs});
                              }}>
                                <Trash2 size={16} />
                              </button>
                            </div>
                          ))}
                        </div>
                        <button type="button" className="btn btn-outline btn-sm mt-sm flex items-center gap-xs" onClick={() => {
                          setFormData({...formData, languages: [...formData.languages, { id: Date.now(), name: '', proficiency: 50, level: '' }]});
                        }}>
                          <Plus size={14} /> Add Language
                        </button>
                      </div>
                    </div>
                  )}

                  {editTab === 'projects' && (
                    <div className="tab-pane animate-fade-in">
                      <div className="form-section">
                        <h3 className="tab-pane-title">Current Project</h3>
                        <div className="grid grid-cols-2 gap-md mb-md">
                          <div className="form-group"><label>Project Name</label><input type="text" className="form-control" value={formData.currentProject.name} onChange={(e) => setFormData({...formData, currentProject: {...formData.currentProject, name: e.target.value}})} /></div>
                          <div className="form-group"><label>Role</label><input type="text" className="form-control" value={formData.currentProject.role} onChange={(e) => setFormData({...formData, currentProject: {...formData.currentProject, role: e.target.value}})} /></div>
                        </div>
                        <div className="form-group"><label>Description</label><textarea className="form-control" rows="2" value={formData.currentProject.description} onChange={(e) => setFormData({...formData, currentProject: {...formData.currentProject, description: e.target.value}})}></textarea></div>

                        <h3 className="tab-pane-title mt-md">Previous Projects</h3>
                        <div className="array-edit-list">
                          {formData.previousProjects.map((proj, index) => (
                            <div key={proj.id} className="array-edit-item" style={{flexDirection: 'column', padding: '10px', border: '1px solid var(--border-color)', borderRadius: '4px'}}>
                              <div className="flex gap-sm w-full">
                                <input type="text" className="form-control flex-1" placeholder="Project Name" value={proj.name} onChange={(e) => {
                                  const newProjs = [...formData.previousProjects];
                                  newProjs[index].name = e.target.value;
                                  setFormData({...formData, previousProjects: newProjs});
                                }} />
                                <input type="text" className="form-control" style={{width: '120px'}} placeholder="Period" value={proj.period} onChange={(e) => {
                                  const newProjs = [...formData.previousProjects];
                                  newProjs[index].period = e.target.value;
                                  setFormData({...formData, previousProjects: newProjs});
                                }} />
                                <button type="button" className="icon-btn text-error" onClick={() => {
                                  const newProjs = formData.previousProjects.filter((_, i) => i !== index);
                                  setFormData({...formData, previousProjects: newProjs});
                                }}>
                                  <Trash2 size={16} />
                                </button>
                              </div>
                              <textarea className="form-control mt-xs w-full" rows="1" placeholder="Description" value={proj.description} onChange={(e) => {
                                const newProjs = [...formData.previousProjects];
                                newProjs[index].description = e.target.value;
                                setFormData({...formData, previousProjects: newProjs});
                              }}></textarea>
                              <input type="text" className="form-control mt-xs w-full" placeholder="Comma separated tags" value={proj.tags.join(', ')} onChange={(e) => {
                                const newProjs = [...formData.previousProjects];
                                newProjs[index].tags = e.target.value.split(',').map(s => s.trim());
                                setFormData({...formData, previousProjects: newProjs});
                              }} />
                            </div>
                          ))}
                        </div>
                        <button type="button" className="btn btn-outline btn-sm mt-sm flex items-center gap-xs" onClick={() => {
                          setFormData({...formData, previousProjects: [...formData.previousProjects, { id: Date.now(), name: '', period: '', description: '', tags: [], theme: 'primary' }]});
                        }}>
                          <Plus size={14} /> Add Project
                        </button>

                        <h3 className="tab-pane-title mt-md">Timeline</h3>
                        <div className="array-edit-list">
                          {formData.timeline.map((item, index) => (
                            <div key={item.id} className="array-edit-item" style={{flexDirection: 'column', padding: '10px', border: '1px solid var(--border-color)', borderRadius: '4px'}}>
                              <div className="flex gap-sm w-full">
                                <input type="text" className="form-control flex-1" placeholder="Title" value={item.title} onChange={(e) => {
                                  const newTimeline = [...formData.timeline];
                                  newTimeline[index].title = e.target.value;
                                  setFormData({...formData, timeline: newTimeline});
                                }} />
                                <input type="text" className="form-control" style={{width: '120px'}} placeholder="Date" value={item.date} onChange={(e) => {
                                  const newTimeline = [...formData.timeline];
                                  newTimeline[index].date = e.target.value;
                                  setFormData({...formData, timeline: newTimeline});
                                }} />
                                <button type="button" className="icon-btn text-error" onClick={() => {
                                  const newTimeline = formData.timeline.filter((_, i) => i !== index);
                                  setFormData({...formData, timeline: newTimeline});
                                }}>
                                  <Trash2 size={16} />
                                </button>
                              </div>
                              <textarea className="form-control mt-xs w-full" rows="1" placeholder="Description" value={item.desc} onChange={(e) => {
                                const newTimeline = [...formData.timeline];
                                newTimeline[index].desc = e.target.value;
                                setFormData({...formData, timeline: newTimeline});
                              }}></textarea>
                            </div>
                          ))}
                        </div>
                        <button type="button" className="btn btn-outline btn-sm mt-sm flex items-center gap-xs" onClick={() => {
                          setFormData({...formData, timeline: [...formData.timeline, { id: Date.now(), title: '', date: '', desc: '', icon: 'Star' }]});
                        }}>
                          <Plus size={14} /> Add Event
                        </button>
                      </div>
                    </div>
                  )}

                  {editTab === 'education' && (
                    <div className="tab-pane animate-fade-in">
                      <h3 className="tab-pane-title">Education</h3>
                      <div className="grid grid-cols-2 gap-md mb-md">
                        <div className="form-group"><label>Degree</label><input type="text" className="form-control" value={formData.education.degree} onChange={(e) => setFormData({...formData, education: {...formData.education, degree: e.target.value}})} /></div>
                        <div className="form-group"><label>School</label><input type="text" className="form-control" value={formData.education.school} onChange={(e) => setFormData({...formData, education: {...formData.education, school: e.target.value}})} /></div>
                      </div>
                      
                      <h3 className="tab-pane-title mt-md">Career Goal</h3>
                      <div className="grid grid-cols-2 gap-md mb-md">
                        <div className="form-group"><label>Target Position</label><input type="text" className="form-control" value={formData.goal.title} onChange={(e) => setFormData({...formData, goal: {...formData.goal, title: e.target.value}})} /></div>
                        <div className="form-group"><label>Missing Skill</label><input type="text" className="form-control" value={formData.goal.missing} onChange={(e) => setFormData({...formData, goal: {...formData.goal, missing: e.target.value}})} /></div>
                      </div>
                    </div>
                  )}

                  {editTab === 'documents' && (
                    <div className="tab-pane animate-fade-in">
                      <div className="form-section">
                        <h3 className="tab-pane-title">Uploaded Documents</h3>
                        <div className="document-edit-list">
                          {formData.documents.map((doc, idx) => (
                            <div key={doc.id} className="document-edit-item">
                              <FileText size={20} className="text-secondary" />
                              <div className="doc-info-edit">
                                <span className="doc-name">{doc.name}</span>
                                <span className="doc-size">{doc.size}</span>
                              </div>
                              <button type="button" className="icon-btn text-error" onClick={() => {
                                const newDocs = formData.documents.filter((_, i) => i !== idx);
                                setFormData({...formData, documents: newDocs});
                              }}>
                                <Trash2 size={16} />
                              </button>
                            </div>
                          ))}
                        </div>

                        <label className="upload-dropzone mt-md" style={{ display: 'flex', cursor: 'pointer' }}>
                          <Upload size={32} className="text-tertiary mb-sm" />
                          <p className="m-0 font-medium text-secondary">Click to choose documents</p>
                          <p className="m-0 text-xs text-tertiary">Select PDF, Word, or other files (e.g., Resume, Certifications, etc.)</p>
                          <input 
                            type="file" 
                            multiple 
                            style={{ display: 'none' }}
                            onChange={handleUploadDocument}
                          />
                        </label>
                      </div>
                    </div>
                  )}
                </div>

                <div className="modal-footer" style={{ marginTop: '20px', paddingTop: '20px', borderTop: '1px solid var(--border-color)' }}>
                  <button type="button" className="btn btn-outline" onClick={() => setIsEditModalOpen(false)}>Cancel</button>
                  <button type="submit" className="btn btn-primary">Update Profile</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
