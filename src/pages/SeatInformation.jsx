import React, { useState } from 'react';
import { Card, CardHeader, CardBody } from '../components/ui/Card';
import { MapPin, Calendar, Clock, Monitor, User, Search, Check, CheckCircle, X } from 'lucide-react';
import './SeatInformation.css';

// Mock data for floorplan seats
const MOCK_SEATS = Array.from({ length: 24 }, (_, i) => ({
  id: `A3-${i + 1}`,
  status: i === 4 ? 'mine' : (i % 3 === 0 || i === 7 || i === 14) ? 'occupied' : 'available',
  occupant: i === 4 ? 'You' : (i % 3 === 0 || i === 7 || i === 14) ? 'Colleague' : null
}));

export const SeatInformation = () => {
  const [activeTab, setActiveTab] = useState('my-desk');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSeat, setSelectedSeat] = useState(null);
  const [bookingDate, setBookingDate] = useState('');
  
  const [bookingStatus, setBookingStatus] = useState(null); // 'success' or null

  const handleSeatClick = (seat) => {
    if (seat.status === 'available') {
      setSelectedSeat(seat.id === selectedSeat ? null : seat.id);
    }
  };

  const handleBookWorkspace = (e) => {
    e.preventDefault();
    if (!selectedSeat || !bookingDate) return;
    
    // Simulate booking
    setBookingStatus('success');
    setTimeout(() => {
      setBookingStatus(null);
      setSelectedSeat(null);
      setActiveTab('my-desk');
    }, 3000);
  };

  return (
    <div className="seat-page animate-fade-in" style={{ backgroundColor: 'var(--bg-main)', minHeight: '100vh', padding: '0' }}>
      <div className="page-header mb-xl" style={{ padding: '24px 32px', backgroundColor: '#fff', borderBottom: '1px solid var(--border-light)' }}>
        <h1 className="text-2xl font-bold text-primary-color m-0" style={{ color: 'var(--text-primary)' }}>Smart Workforce</h1>
      </div>

      <div className="seat-tabs mb-lg" style={{ padding: '0 32px', display: 'none' }}>
        <button 
          className={`seat-tab-btn ${activeTab === 'my-desk' ? 'active' : ''}`}
          onClick={() => setActiveTab('my-desk')}
        >
          <User size={18} /> View assigned desk
        </button>
        <button 
          className={`seat-tab-btn ${activeTab === 'book' ? 'active' : ''}`}
          onClick={() => setActiveTab('book')}
        >
          <Monitor size={18} /> Book workspace (if enabled)
        </button>
      </div>

      <div className="seat-content">
        {activeTab === 'my-desk' && (
          <div className="tab-pane-content animate-fade-in" style={{ padding: '32px' }}>
            <div className="desk-grid" style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 400px) minmax(300px, 400px)', gap: '32px', justifyContent: 'center' }}>
              <Card className="assigned-desk-card" style={{ backgroundColor: '#fff', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', border: '1px solid #eee' }}>
                <CardBody className="p-xl flex-col gap-lg" style={{ height: '100%', display: 'flex', padding: '32px' }}>
                  <div className="flex gap-xl mb-md" style={{ alignItems: 'flex-start' }}>
                    <div className="desk-id-large font-bold" style={{ fontSize: '4.5rem', lineHeight: '1', color: '#2563eb', letterSpacing: '-1px' }}>
                      <div>DA</div>
                      <div>01</div>
                    </div>
                    <div className="desk-details" style={{ fontSize: '1.25rem', color: '#555', lineHeight: '1.6', paddingTop: '10px' }}>
                      <div style={{ color: '#444' }}>Building A</div>
                      <div>• Floor 3</div>
                      <div>• Zone B</div>
                    </div>
                  </div>
                  
                  <div className="desk-illustration flex justify-center py-lg flex-grow" style={{ padding: '40px 0 20px' }}>
                    <svg width="220" height="140" viewBox="0 0 220 140" fill="none" xmlns="http://www.w3.org/2000/svg">
                      {/* Monitor Screen */}
                      <rect x="45" y="30" width="65" height="45" rx="3" stroke="#60a5fa" strokeWidth="3" />
                      {/* Monitor Stand */}
                      <rect x="73" y="75" width="9" height="15" fill="#60a5fa" />
                      <rect x="62" y="90" width="31" height="4" rx="2" fill="#60a5fa" />
                      
                      {/* Desk Surface */}
                      <rect x="30" y="94" width="165" height="4" rx="2" fill="#60a5fa" />
                      
                      {/* Left Leg */}
                      <rect x="33" y="98" width="4" height="45" fill="#60a5fa" />
                      
                      {/* Drawer Cabinet */}
                      <rect x="135" y="98" width="55" height="45" stroke="#60a5fa" strokeWidth="3" fill="#fff" />
                      {/* Drawer separator */}
                      <line x1="135" y1="120" x2="190" y2="120" stroke="#60a5fa" strokeWidth="2" />
                      {/* Drawer Handles */}
                      <rect x="155" y="107" width="15" height="3" rx="1.5" fill="#60a5fa" />
                      <rect x="155" y="128" width="15" height="3" rx="1.5" fill="#60a5fa" />
                      
                      {/* Plant Leaves */}
                      <path d="M162 65 C 145 40, 158 25, 162 25 C 166 25, 179 40, 162 65" stroke="#4ade80" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M162 65 C 158 48, 145 35, 145 35 C 145 35, 153 48, 162 65" stroke="#4ade80" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M162 65 C 166 48, 179 35, 179 35 C 179 35, 171 48, 162 65" stroke="#4ade80" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                      {/* Plant Stem */}
                      <line x1="162" y1="55" x2="162" y2="70" stroke="#4ade80" strokeWidth="3" strokeLinecap="round" />
                      
                      {/* Plant Pot */}
                      <polygon points="152,70 172,70 168,88 156,88" stroke="#60a5fa" strokeWidth="3" fill="#fff" strokeLinejoin="round" />
                      <rect x="150" y="67" width="24" height="4" fill="#60a5fa" rx="1" />
                    </svg>
                  </div>

                  <hr style={{ border: 'none', borderTop: '1px solid #ddd', margin: '20px 0' }} />

                  <div className="desk-amenities mt-sm">
                    <h4 className="text-lg font-bold mb-md" style={{ color: '#0f172a' }}>Amenities at this desk</h4>
                    <ul className="amenity-list" style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '16px' }}>
                      <li className="flex items-center gap-md" style={{ color: '#444', fontSize: '1.1rem' }}>
                        <Check size={24} color="#4ade80" strokeWidth={3} /> Dual 27" Monitors
                      </li>
                      <li className="flex items-center gap-md" style={{ color: '#444', fontSize: '1.1rem' }}>
                        <Check size={24} color="#4ade80" strokeWidth={3} /> Ergonomic Chair
                      </li>
                    </ul>
                  </div>
                </CardBody>
              </Card>

              <Card className="colleague-search-card" style={{ backgroundColor: '#fff', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', border: '1px solid #eee' }}>
                <CardBody className="p-xl flex-col" style={{ height: '100%', display: 'flex', padding: '32px' }}>
                  <div className="search-input-wrapper mb-xl" style={{ position: 'relative' }}>
                    <Search size={24} className="search-icon" style={{ left: '16px', top: '50%', transform: 'translateY(-50%)', position: 'absolute', color: '#888', pointerEvents: 'none' }} />
                    <select 
                      className="form-control" 
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      style={{ 
                        width: '100%', 
                        padding: '16px 16px 16px 56px', 
                        fontSize: '1.25rem', 
                        borderRadius: '6px', 
                        border: '1px solid #ccc',
                        color: '#666',
                        backgroundColor: '#fafafa',
                        cursor: 'pointer'
                      }}
                    >
                      <option value="">Select a colleague...</option>
                      <option value="Jane Smith">Jane Smith</option>
                      <option value="John Doe">John Doe</option>
                      <option value="Alice Johnson">Alice Johnson</option>
                      <option value="Michael Brown">Michael Brown</option>
                    </select>
                  </div>
                  
                  {searchQuery !== '' ? (
                    <div className="search-results animate-fade-in mt-xl">
                      <div className="search-result-item" style={{ display: 'flex', gap: '16px', padding: '16px', border: '1px solid #eee', borderRadius: '8px' }}>
                        <div className="avatar bg-brown-light text-primary" style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: '#2563eb' }}>
                          {searchQuery.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
                        </div>
                        <div className="result-info">
                          <p className="font-medium m-0" style={{ fontSize: '1.1rem', color: '#333' }}>{searchQuery}</p>
                          <p className="text-sm text-secondary m-0" style={{ color: '#666' }}>Desk B2-12 (Building B, Floor 2)</p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="search-empty text-left flex-grow" style={{ display: 'flex', flexDirection: 'column', paddingTop: '32px' }}>
                      <User size={54} className="mb-xl" color="#2563eb" strokeWidth={2.5} style={{ marginBottom: '32px' }} />
                      <p className="m-0" style={{ color: '#444', fontSize: '1.4rem', lineHeight: '1.6' }}>
                        Select a name<br/>
                        to locate<br/>
                        their desk.
                      </p>
                    </div>
                  )}
                </CardBody>
              </Card>
            </div>
          </div>
        )}

        {activeTab === 'book' && (
          <div className="tab-pane-content animate-fade-in">
            <Card>
              <CardBody>
                {bookingStatus === 'success' ? (
                  <div className="booking-success text-center py-xl animate-fade-in">
                    <CheckCircle size={64} className="text-success mb-md" />
                    <h2 className="m-0 mb-sm">Workspace Booked Successfully!</h2>
                    <p className="text-secondary">Your reservation for desk {selectedSeat} has been confirmed.</p>
                  </div>
                ) : (
                  <div className="booking-container">
                    <div className="booking-sidebar">
                      <h3 className="mb-md">Reservation Details</h3>
                      <form onSubmit={handleBookWorkspace}>
                        <div className="form-group mb-md">
                          <label>Date</label>
                          <div className="input-with-icon">
                            <Calendar size={16} className="input-icon text-secondary" />
                            <input 
                              type="date" 
                              className="form-control pl-xl" 
                              value={bookingDate}
                              onChange={(e) => setBookingDate(e.target.value)}
                              required
                            />
                          </div>
                        </div>
                        <div className="form-group mb-lg">
                          <label>Location</label>
                          <select className="form-control">
                            <option>Building A - Floor 3</option>
                            <option>Building A - Floor 4</option>
                            <option>Building B - Floor 1</option>
                          </select>
                        </div>

                        <div className="selected-seat-summary mb-lg">
                          <p className="text-sm text-secondary mb-xs">Selected Desk:</p>
                          <h4 className="m-0 font-bold text-primary">
                            {selectedSeat || 'None Selected'}
                          </h4>
                        </div>

                        <button 
                          type="submit" 
                          className="btn btn-primary w-full"
                          disabled={!selectedSeat || !bookingDate}
                        >
                          Confirm Booking
                        </button>
                      </form>
                    </div>

                    <div className="booking-floorplan">
                      <div className="floorplan-header flex-between mb-md">
                        <h4 className="m-0">Floor 3 Layout</h4>
                        <div className="legend">
                          <span className="legend-item"><span className="legend-color available"></span> Available</span>
                          <span className="legend-item"><span className="legend-color occupied"></span> Occupied</span>
                          <span className="legend-item"><span className="legend-color selected"></span> Selected</span>
                        </div>
                      </div>
                      
                      <div className="floorplan-grid">
                        {MOCK_SEATS.map((seat) => (
                          <div 
                            key={seat.id}
                            className={`seat-box status-${seat.status} ${selectedSeat === seat.id ? 'selected' : ''}`}
                            onClick={() => handleSeatClick(seat)}
                            title={seat.occupant ? `Occupied by ${seat.occupant}` : 'Available'}
                          >
                            <Monitor size={20} className="seat-icon" />
                            <span className="seat-id">{seat.id}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </CardBody>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};
