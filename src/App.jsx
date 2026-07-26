import React, { useState } from 'react';
import { 
  Home, CalendarCheck, User, LayoutGrid, BarChart2, 
  Wallet, KeyRound, CheckCircle2, Smartphone, 
  CreditCard, ShieldCheck, Bed, Building2, Users,
  Plus, Search, ChevronLeft, LogOut, Key
} from 'lucide-react';
import './index.css';

const initialRooms = [
  { id: 1, roomNumber: '101', type: 'Single', capacity: 1, floor: '1st Floor', price: 15000, status: 'available' },
  { id: 2, roomNumber: '102', type: 'Shared', capacity: 2, floor: '1st Floor', price: 12000, status: 'booked' },
  { id: 3, roomNumber: '204', type: 'Shared', capacity: 4, floor: '2nd Floor', price: 8000, status: 'available' },
  { id: 4, roomNumber: '305', type: 'Double', capacity: 2, floor: '3rd Floor', price: 14000, status: 'available' },
  { id: 5, roomNumber: '410', type: 'Single', capacity: 1, floor: '4th Floor', price: 16000, status: 'available' },
  { id: 6, roomNumber: '411', type: 'Single', capacity: 1, floor: '4th Floor', price: 16000, status: 'available' },
  { id: 7, roomNumber: '501', type: 'Double', capacity: 2, floor: '5th Floor', price: 14500, status: 'available' },
  { id: 8, roomNumber: '502', type: 'Shared', capacity: 4, floor: '5th Floor', price: 8500, status: 'booked' },
];

export default function App() {
  const [currentUser, setCurrentUser] = useState(null); 
  const [currentRole, setCurrentRole] = useState('student');
  const [activeTab, setActiveTab] = useState('home'); 
  const [currentScreen, setCurrentScreen] = useState('auth'); 
  const [rooms, setRooms] = useState(initialRooms);
  const [bookings, setBookings] = useState([]);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [bookingContext, setBookingContext] = useState(null);

  const handleLogin = (e, role, formData) => {
    e.preventDefault();
    setCurrentRole(role);
    setCurrentUser(formData);
    setActiveTab(role === 'admin' ? 'overview' : 'home');
    setCurrentScreen(role === 'admin' ? 'admin-main' : 'student-main');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentScreen('auth');
  };

  const KeyTag = ({ room, onClick, disabled }) => (
    <div 
      className={`key-tag ${!disabled ? 'interactive' : 'disabled'}`}
      onClick={!disabled ? onClick : undefined}
      style={{ cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.6 : 1 }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h2 className="engraved-text" style={{ fontSize: '36px', lineHeight: 1 }}>{room.roomNumber}</h2>
          <p style={{ fontSize: '14px', color: 'var(--color-slate-soft)', marginTop: '8px' }}>
            {room.type} • {room.capacity} Person{room.capacity > 1 ? 's' : ''}
          </p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div className={room.status === 'available' ? 'thread-status thread-available' : 'thread-status thread-booked'}>
            {room.status}
          </div>
        </div>
      </div>
      
      <div style={{ marginTop: 'auto', paddingTop: '24px' }}>
        <p style={{ fontFamily: 'var(--font-display)', color: 'var(--color-brass)', fontSize: '20px' }}>
          ${room.price.toLocaleString()} <span style={{ fontSize: '13px', color: 'var(--color-slate-soft)', fontFamily: 'var(--font-body)' }}>/ sem</span>
        </p>
      </div>
    </div>
  );

  const TopNav = () => (
    <div className="top-nav">
      <div className="brand">
        <KeyRound size={24} color="var(--color-brass)" />
        <span>Hostel Booking App</span>
      </div>
      
      <div className="nav-links">
        {currentRole === 'student' ? (
          <>
            <button className={`nav-link ${activeTab === 'home' && currentScreen === 'student-main' ? 'active' : ''}`} onClick={() => { setActiveTab('home'); setCurrentScreen('student-main'); }}>
              <Home size={18} /> <span>Home</span>
            </button>
            <button className={`nav-link ${activeTab === 'history' && currentScreen === 'student-main' ? 'active' : ''}`} onClick={() => { setActiveTab('history'); setCurrentScreen('student-main'); }}>
              <CalendarCheck size={18} /> <span>Bookings</span>
            </button>
            <button className={`nav-link ${activeTab === 'profile' && currentScreen === 'student-main' ? 'active' : ''}`} onClick={() => { setActiveTab('profile'); setCurrentScreen('student-main'); }}>
              <User size={18} /> <span>Profile</span>
            </button>
          </>
        ) : (
          <>
            <button className={`nav-link ${activeTab === 'overview' && currentScreen === 'admin-main' ? 'active' : ''}`} onClick={() => { setActiveTab('overview'); setCurrentScreen('admin-main'); }}>
              <BarChart2 size={18} /> <span>Overview</span>
            </button>
            <button className={`nav-link ${activeTab === 'rooms' && currentScreen === 'admin-main' ? 'active' : ''}`} onClick={() => { setActiveTab('rooms'); setCurrentScreen('admin-main'); }}>
              <LayoutGrid size={18} /> <span>Rooms</span>
            </button>
            <button className={`nav-link ${activeTab === 'bookings' && currentScreen === 'admin-main' ? 'active' : ''}`} onClick={() => { setActiveTab('bookings'); setCurrentScreen('admin-main'); }}>
              <CalendarCheck size={18} /> <span>Bookings</span>
            </button>
            <button className={`nav-link ${activeTab === 'profile' && currentScreen === 'admin-main' ? 'active' : ''}`} onClick={() => { setActiveTab('profile'); setCurrentScreen('admin-main'); }}>
              <User size={18} /> <span>Profile</span>
            </button>
          </>
        )}
        <div style={{ width: '1px', height: '24px', background: 'rgba(255,255,255,0.2)', margin: '0 8px' }}></div>
        <button className="nav-link" onClick={handleLogout}>
          <LogOut size={18} /> <span>Logout</span>
        </button>
      </div>
    </div>
  );

  const AuthScreen = () => {
    const [role, setRole] = useState('student');
    const [formData, setFormData] = useState({ name: '', email: '', password: '', admissionNumber: '' });

    return (
      <div className="auth-layout fade-in">
        <div className="auth-brand">
          <div style={{ width: '80px', height: '80px', background: 'var(--color-brass)', borderRadius: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '32px' }}>
            <KeyRound size={40} color="var(--color-ink-navy)" />
          </div>
          <h1 style={{ color: 'var(--color-card-white)', fontSize: '48px', marginBottom: '16px', textAlign: 'center' }}>Hostel Booking App</h1>
          <p style={{ color: 'var(--color-brass-soft)', fontSize: '18px', textAlign: 'center', maxWidth: '400px', lineHeight: 1.6 }}>
            The complete management solution for student accommodation. Step up to an organized, stress-free campus life.
          </p>
        </div>
        
        <div className="auth-form-container">
          <div className="auth-form-card">
            <h2 style={{ fontSize: '28px', marginBottom: '8px' }}>Welcome back.</h2>
            <p style={{ color: 'var(--color-slate-soft)', marginBottom: '32px' }}>Sign in or register to continue.</p>

            <div style={{ display: 'flex', background: 'var(--color-canvas)', borderRadius: '12px', padding: '4px', marginBottom: '32px' }}>
              <button 
                className={`btn-outline ${role === 'student' ? 'active' : ''}`}
                style={{ flex: 1, padding: '12px', fontSize: '14px', border: 'none', background: role === 'student' ? 'var(--color-card-white)' : 'transparent', color: role === 'student' ? 'var(--color-ink-navy)' : 'var(--color-slate)', borderRadius: '8px', fontWeight: '600', boxShadow: role === 'student' ? '0 2px 4px rgba(0,0,0,0.05)' : 'none' }}
                onClick={() => setRole('student')}
              >Student</button>
              <button 
                className={`btn-outline ${role === 'admin' ? 'active' : ''}`}
                style={{ flex: 1, padding: '12px', fontSize: '14px', border: 'none', background: role === 'admin' ? 'var(--color-card-white)' : 'transparent', color: role === 'admin' ? 'var(--color-ink-navy)' : 'var(--color-slate)', borderRadius: '8px', fontWeight: '600', boxShadow: role === 'admin' ? '0 2px 4px rgba(0,0,0,0.05)' : 'none' }}
                onClick={() => setRole('admin')}
              >Warden (Staff)</button>
            </div>
            
            <form onSubmit={(e) => handleLogin(e, role, formData)}>
              <div style={{ marginBottom: '16px' }}>
                <label className="label">Full Name</label>
                <input type="text" className="input" placeholder="e.g. Alex Johnson" required onChange={e => setFormData({...formData, name: e.target.value})} />
              </div>
              
              {role === 'student' && (
                <div style={{ marginBottom: '16px' }}>
                  <label className="label">Admission Number</label>
                  <input type="text" className="input" placeholder="e.g. CS-2023-1492" required onChange={e => setFormData({...formData, admissionNumber: e.target.value})} />
                </div>
              )}
              
              <div style={{ marginBottom: '16px' }}>
                <label className="label">Email Address</label>
                <input type="email" className="input" placeholder="name@university.edu" required onChange={e => setFormData({...formData, email: e.target.value})} />
              </div>
              
              <div style={{ marginBottom: '32px' }}>
                <label className="label">Password</label>
                <input type="password" className="input" placeholder="••••••••" required onChange={e => setFormData({...formData, password: e.target.value})} />
              </div>

              <button className="btn" type="submit" style={{ width: '100%', padding: '16px' }}>
                Continue to Dashboard
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  };

  const StudentHome = () => {
    const [filter, setFilter] = useState('All');
    
    const filtered = rooms.filter(r => filter === 'All' || r.type === filter);

    return (
      <div className="container fade-in">
        <div style={{ marginBottom: '40px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '24px' }}>
          <div>
            <p style={{ color: 'var(--color-slate)', fontSize: '16px', marginBottom: '8px' }}>Hello, {currentUser.name}</p>
            <h1 style={{ fontSize: '36px' }}>Find your room</h1>
          </div>
          
          <div style={{ display: 'flex', position: 'relative', width: '300px' }}>
            <Search size={18} color="var(--color-slate-soft)" style={{ position: 'absolute', top: '13px', left: '16px' }} />
            <input type="text" className="input" placeholder="Search rooms..." style={{ paddingLeft: '44px' }} />
          </div>
        </div>
        
        <div style={{ display: 'flex', gap: '12px', overflowX: 'auto', paddingBottom: '8px' }}>
          {['All', 'Single', 'Shared', 'Double'].map(f => (
            <button 
              key={f} 
              onClick={() => setFilter(f)}
              className={`filter-pill ${filter === f ? 'active' : ''}`}
            >
              {f} Rooms
            </button>
          ))}
        </div>

        <div className="rooms-grid">
          {filtered.map((room, idx) => (
            <div key={room.id} className="slide-up" style={{ animationDelay: `${idx * 0.05}s` }}>
              <KeyTag 
                room={room} 
                disabled={room.status === 'booked'} 
                onClick={() => {
                  if (room.status === 'available') {
                    setSelectedRoom(room);
                    setCurrentScreen('student-room');
                  }
                }} 
              />
            </div>
          ))}
        </div>
      </div>
    );
  };

  const StudentRoomDetail = () => {
    const [duration, setDuration] = useState(1);
    
    if (!selectedRoom) return null;
    const total = selectedRoom.price * duration;

    return (
      <div className="container fade-in">
        <button onClick={() => setCurrentScreen('student-main')} className="btn-outline" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', border: 'none', padding: '8px 0', marginBottom: '32px', fontWeight: '500', cursor: 'pointer', background: 'none' }}>
          <ChevronLeft size={20} /> Back to Rooms
        </button>

        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 450px) 1fr', gap: '48px', alignItems: 'start' }}>
          
          <div className="key-tag" style={{ padding: '64px 32px', textAlign: 'center' }}>
            <h1 className="engraved-text" style={{ fontSize: '80px', marginBottom: '24px' }}>{selectedRoom.roomNumber}</h1>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-slate)', fontSize: '15px' }}>
                <Building2 size={20} color="var(--color-slate-soft)" /> {selectedRoom.floor}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-slate)', fontSize: '15px' }}>
                <Users size={20} color="var(--color-slate-soft)" /> {selectedRoom.capacity} pax
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-slate)', fontSize: '15px' }}>
                <Bed size={20} color="var(--color-slate-soft)" /> {selectedRoom.type}
              </div>
            </div>
          </div>

          <div style={{ background: 'var(--color-card-white)', padding: '40px', borderRadius: '16px', border: '1px solid var(--color-line)' }}>
            <h2 style={{ fontSize: '28px', marginBottom: '32px' }}>Booking Details</h2>
            
            <div style={{ marginBottom: '32px' }}>
              <h3 style={{ fontSize: '16px', marginBottom: '16px', fontFamily: 'var(--font-body)', fontWeight: '600' }}>Duration</h3>
              <div style={{ display: 'flex', gap: '16px' }}>
                {[1, 2, 3].map(sem => (
                  <button 
                    key={sem} 
                    onClick={() => setDuration(sem)}
                    className={`btn-outline ${duration === sem ? 'active' : ''}`}
                    style={{ flex: 1, padding: '14px', borderRadius: '8px', fontWeight: '600', cursor: 'pointer' }}
                  >
                    {sem} Semester{sem > 1 ? 's' : ''}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ marginBottom: '40px' }}>
               <h3 style={{ fontSize: '16px', marginBottom: '16px', fontFamily: 'var(--font-body)', fontWeight: '600' }}>Expected Move-in</h3>
               <input type="date" className="input" defaultValue="2027-01-10" />
            </div>

            <div style={{ background: 'var(--color-canvas)', padding: '24px', borderRadius: '12px', marginBottom: '32px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <span style={{ color: 'var(--color-slate)', fontSize: '15px' }}>Room Price per Semester</span>
                <span style={{ fontWeight: '500' }}>${selectedRoom.price.toLocaleString()}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--color-line)', paddingTop: '16px', marginTop: '16px' }}>
                <span style={{ color: 'var(--color-ink-navy)', fontSize: '16px', fontWeight: '600' }}>Total Amount Due</span>
                <span style={{ fontFamily: 'var(--font-display)', color: 'var(--color-ink-navy)', fontSize: '32px' }}>
                  ${total.toLocaleString()}
                </span>
              </div>
            </div>

            {selectedRoom.status === 'booked' && (
              <div style={{ marginBottom: '24px', padding: '16px', background: 'rgba(180, 69, 58, 0.1)', color: 'var(--color-clay-red)', borderRadius: '12px', fontSize: '14px', display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                <ShieldCheck size={20} />
                <div>
                  <strong>Room Unavailable</strong>
                  <p style={{ marginTop: '4px' }}>This room was just booked by someone else.</p>
                </div>
              </div>
            )}

            <button 
              className="btn" 
              style={{ width: '100%', padding: '18px', fontSize: '16px' }}
              disabled={selectedRoom.status === 'booked'}
              onClick={() => {
                setBookingContext({ duration, date: '2027-01-10', total });
                setCurrentScreen('student-payment');
              }}
            >
              Continue to Payment
            </button>
          </div>
        </div>
      </div>
    );
  };

  const StudentPayment = () => {
    const [method, setMethod] = useState('card');

    const handlePay = () => {
      const code = 'HB-' + Math.random().toString(36).substr(2, 5).toUpperCase();
      
      setRooms(rooms.map(r => r.id === selectedRoom.id ? { ...r, status: 'booked' } : r));
      setBookings([{
        id: code,
        room: selectedRoom,
        date: new Date().toLocaleDateString(),
        total: bookingContext.total,
        student: currentUser
      }, ...bookings]);
      
      setBookingContext(prev => ({ ...prev, ref: code }));
      setCurrentScreen('student-confirm');
    };

    return (
      <div className="container fade-in">
        <button onClick={() => setCurrentScreen('student-room')} className="btn-outline" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', border: 'none', padding: '8px 0', marginBottom: '32px', fontWeight: '500', cursor: 'pointer', background: 'none' }}>
          <ChevronLeft size={20} /> Back to Details
        </button>

        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 400px) 1fr', gap: '48px', alignItems: 'start' }}>
          
          <div style={{ background: 'var(--color-ink-navy)', padding: '40px', borderRadius: '16px', color: 'var(--color-card-white)' }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '24px', marginBottom: '32px' }}>Order Summary</h3>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', paddingBottom: '16px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
              <span style={{ color: 'var(--color-slate-soft)' }}>Room</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontWeight: '500', fontSize: '18px' }}>{selectedRoom.roomNumber}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', paddingBottom: '16px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
              <span style={{ color: 'var(--color-slate-soft)' }}>Duration</span>
              <span style={{ fontWeight: '500' }}>{bookingContext.duration} Semester{bookingContext.duration > 1 ? 's' : ''}</span>
            </div>
             <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', paddingBottom: '16px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
              <span style={{ color: 'var(--color-slate-soft)' }}>Move-in Date</span>
              <span style={{ fontWeight: '500' }}>{bookingContext.date}</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: '32px' }}>
              <span style={{ color: 'var(--color-card-white)', fontSize: '16px' }}>Total Due</span>
              <span style={{ fontFamily: 'var(--font-display)', color: 'var(--color-brass)', fontSize: '36px' }}>
                ${bookingContext.total.toLocaleString()}
              </span>
            </div>
          </div>

          <div style={{ background: 'var(--color-card-white)', padding: '40px', borderRadius: '16px', border: '1px solid var(--color-line)' }}>
            <h2 style={{ fontSize: '24px', marginBottom: '32px' }}>Payment Method</h2>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '32px' }}>
               <button 
                onClick={() => setMethod('card')}
                style={{ padding: '24px', borderRadius: '12px', border: method === 'card' ? '2px solid var(--color-brass)' : '1px solid var(--color-line)', background: 'var(--color-card-white)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', cursor: 'pointer' }}
              >
                <CreditCard size={32} color={method === 'card' ? 'var(--color-brass)' : 'var(--color-slate-soft)'} />
                <span style={{ fontSize: '15px', fontWeight: '500', color: method === 'card' ? 'var(--color-ink-navy)' : 'var(--color-slate-soft)' }}>Credit Card</span>
              </button>
              <button 
                onClick={() => setMethod('mpesa')}
                style={{ padding: '24px', borderRadius: '12px', border: method === 'mpesa' ? '2px solid var(--color-brass)' : '1px solid var(--color-line)', background: 'var(--color-card-white)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', cursor: 'pointer' }}
              >
                <Smartphone size={32} color={method === 'mpesa' ? 'var(--color-brass)' : 'var(--color-slate-soft)'} />
                <span style={{ fontSize: '15px', fontWeight: '500', color: method === 'mpesa' ? 'var(--color-ink-navy)' : 'var(--color-slate-soft)' }}>Mobile Money</span>
              </button>
            </div>

            {method === 'mpesa' ? (
              <div style={{ marginBottom: '40px' }}>
                <label className="label">Phone Number</label>
                <input type="text" className="input" defaultValue="+254 712 345 678" />
              </div>
            ) : (
              <div style={{ marginBottom: '40px' }}>
                <label className="label">Card Details</label>
                <input type="text" className="input" placeholder="4242 4242 4242 4242" style={{ marginBottom: '16px' }} />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <input type="text" className="input" placeholder="MM/YY" />
                  <input type="text" className="input" placeholder="CVC" />
                </div>
              </div>
            )}

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-slate-soft)', fontSize: '13px', justifyContent: 'center', marginBottom: '24px' }}>
              <ShieldCheck size={16} /> Secure, encrypted transaction
            </div>

            <button className="btn" style={{ width: '100%', padding: '18px', fontSize: '16px' }} onClick={handlePay}>
               Pay ${bookingContext.total.toLocaleString()}
            </button>
          </div>
        </div>
      </div>
    );
  };

  const StudentConfirm = () => (
    <div className="container fade-in" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 'calc(100vh - 72px)' }}>
      <div style={{ width: '80px', height: '80px', background: 'rgba(47, 107, 79, 0.1)', borderRadius: '50%', margin: '0 auto 32px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <CheckCircle2 size={40} color="var(--color-moss-green)" />
      </div>
      
      <h1 style={{ fontSize: '40px', marginBottom: '16px' }}>Booking Confirmed</h1>
      <p style={{ color: 'var(--color-slate)', fontSize: '18px', marginBottom: '48px', maxWidth: '500px', textAlign: 'center' }}>
        Your payment was successful and room {selectedRoom.roomNumber} has been secured for you. 
      </p>

      <div className="key-tag" style={{ width: '100%', maxWidth: '400px', textAlign: 'center', padding: '48px 32px' }}>
        <p style={{ fontSize: '13px', color: 'var(--color-slate-soft)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '16px' }}>Reference Code</p>
        <p className="engraved-text" style={{ fontSize: '36px', background: 'var(--color-canvas)', padding: '16px', borderRadius: '12px', border: '1px dashed var(--color-line)' }}>
          {bookingContext.ref}
        </p>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '32px', paddingTop: '32px', borderTop: '1px solid var(--color-line)', textAlign: 'left' }}>
          <div>
            <p style={{ fontSize: '13px', color: 'var(--color-slate-soft)', marginBottom: '8px' }}>Room</p>
            <p style={{ fontFamily: 'var(--font-mono)', fontWeight: '600', color: 'var(--color-ink-navy)', fontSize: '20px' }}>{selectedRoom.roomNumber}</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <p style={{ fontSize: '13px', color: 'var(--color-slate-soft)', marginBottom: '8px' }}>Amount</p>
            <p style={{ fontWeight: '600', color: 'var(--color-ink-navy)', fontSize: '18px' }}>${bookingContext.total.toLocaleString()}</p>
          </div>
        </div>
      </div>

      <button className="btn" style={{ marginTop: '48px', padding: '16px 32px' }} onClick={() => { setActiveTab('history'); setCurrentScreen('student-main'); }}>
        View Your Bookings
      </button>
    </div>
  );

  const StudentHistory = () => (
    <div className="container fade-in">
      <div style={{ marginBottom: '40px' }}>
        <h1 style={{ fontSize: '36px' }}>My Bookings</h1>
        <p style={{ color: 'var(--color-slate)', fontSize: '16px', marginTop: '8px' }}>Admission No: {currentUser.admissionNumber}</p>
      </div>
      
      {bookings.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '80px 0', color: 'var(--color-slate-soft)', background: 'var(--color-card-white)', borderRadius: '16px', border: '1px solid var(--color-line)' }}>
          <CalendarCheck size={48} style={{ margin: '0 auto 16px', opacity: 0.5 }} />
          <p style={{ fontSize: '18px' }}>You haven't made any bookings yet.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))', gap: '24px' }}>
          {bookings.map((b, i) => (
            <div key={b.id} className="slide-up key-tag" style={{ animationDelay: `${i * 0.05}s`, borderLeft: '4px solid var(--color-moss-green)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
                <div>
                  <span style={{ fontSize: '14px', color: 'var(--color-slate-soft)', display: 'block', marginBottom: '4px' }}>Booking Ref</span>
                  <span className="engraved-text" style={{ fontSize: '24px' }}>{b.id}</span>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ fontSize: '14px', color: 'var(--color-slate-soft)', display: 'block', marginBottom: '4px' }}>Room</span>
                  <span className="engraved-text" style={{ fontSize: '24px' }}>{b.room.roomNumber}</span>
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--color-line)', paddingTop: '16px', color: 'var(--color-slate)', fontSize: '15px' }}>
                <span>{b.date}</span>
                <span style={{ fontWeight: '600', color: 'var(--color-ink-navy)' }}>${b.total.toLocaleString()}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const StudentProfile = () => (
    <div className="container fade-in">
       <div style={{ background: 'var(--color-card-white)', borderRadius: '16px', border: '1px solid var(--color-line)', padding: '64px', maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
        <div style={{ width: '120px', height: '120px', borderRadius: '50%', background: 'var(--color-brass)', color: 'var(--color-ink-navy)', fontSize: '48px', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
          {currentUser.name ? currentUser.name.charAt(0) : 'U'}
        </div>
        <h1 style={{ fontSize: '32px', marginBottom: '8px' }}>{currentUser.name}</h1>
        
        {currentRole === 'student' ? (
          <p className="engraved-text" style={{ fontSize: '18px', color: 'var(--color-slate)', background: 'var(--color-canvas)', padding: '8px 16px', borderRadius: '8px', display: 'inline-block' }}>
            {currentUser.admissionNumber}
          </p>
        ) : (
          <p style={{ fontSize: '16px', color: 'var(--color-brass)', fontWeight: '600' }}>Warden Staff</p>
        )}

        <div style={{ borderTop: '1px solid var(--color-line)', marginTop: '48px', paddingTop: '48px' }}>
          <button onClick={handleLogout} className="btn btn-outline" style={{ display: 'inline-flex', padding: '16px 32px' }}>
            <LogOut size={18} /> Sign Out
          </button>
        </div>
      </div>
    </div>
  );

  // --- ADMIN SCREENS ---

  const AdminOverview = () => {
    const total = rooms.length;
    const occupied = rooms.filter(r => r.status === 'booked').length;
    const available = total - occupied;

    return (
      <div className="container fade-in">
        <div style={{ marginBottom: '40px' }}>
          <h1 style={{ fontSize: '36px' }}>Warden Dashboard</h1>
          <p style={{ color: 'var(--color-slate)', fontSize: '16px', marginTop: '8px' }}>Facility overview & statistics</p>
        </div>

        <div className="stats-grid">
          <div style={{ background: 'var(--color-card-white)', padding: '32px', borderRadius: '16px', border: '1px solid var(--color-line)' }}>
            <div style={{ color: 'var(--color-slate-soft)', marginBottom: '16px' }}><LayoutGrid size={24} /></div>
            <h2 style={{ fontSize: '48px', marginBottom: '8px' }}>{total}</h2>
            <p style={{ fontSize: '15px', color: 'var(--color-slate-soft)' }}>Total Rooms</p>
          </div>
          <div style={{ background: 'var(--color-card-white)', padding: '32px', borderRadius: '16px', border: '1px solid var(--color-line)' }}>
            <div style={{ color: 'var(--color-moss-green)', marginBottom: '16px' }}><CheckCircle2 size={24} /></div>
            <h2 style={{ fontSize: '48px', marginBottom: '8px' }}>{available}</h2>
            <p style={{ fontSize: '15px', color: 'var(--color-slate-soft)' }}>Available Units</p>
          </div>
          <div style={{ background: 'var(--color-card-white)', padding: '32px', borderRadius: '16px', border: '1px solid var(--color-line)' }}>
            <div style={{ color: 'var(--color-clay-red)', marginBottom: '16px' }}><Bed size={24} /></div>
            <h2 style={{ fontSize: '48px', marginBottom: '8px' }}>{occupied}</h2>
            <p style={{ fontSize: '15px', color: 'var(--color-slate-soft)' }}>Occupied Units</p>
          </div>
          <div style={{ background: 'var(--color-card-white)', padding: '32px', borderRadius: '16px', border: '1px solid var(--color-line)' }}>
            <div style={{ color: 'var(--color-brass)', marginBottom: '16px' }}><Wallet size={24} /></div>
            <h2 style={{ fontSize: '48px', marginBottom: '8px' }}>{bookings.length}</h2>
            <p style={{ fontSize: '15px', color: 'var(--color-slate-soft)' }}>Total Transactions</p>
          </div>
        </div>
      </div>
    );
  };

  const AdminRooms = () => {
    const toggleStatus = (id) => {
      setRooms(rooms.map(r => r.id === id ? { ...r, status: r.status === 'available' ? 'booked' : 'available' } : r));
    };

    return (
      <div className="container fade-in">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '40px' }}>
          <div>
            <h1 style={{ fontSize: '36px' }}>Room Management</h1>
            <p style={{ color: 'var(--color-slate)', fontSize: '16px', marginTop: '8px' }}>Add or update facility statuses</p>
          </div>
          <button className="btn" style={{ padding: '12px 24px' }}>
            <Plus size={18} /> Add Room
          </button>
        </div>

        <div className="table-card">
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--color-line)', background: 'var(--color-canvas)' }}>
                <th style={{ padding: '16px 24px', fontSize: '13px', color: 'var(--color-slate-soft)', fontWeight: '600', textTransform: 'uppercase' }}>Room No</th>
                <th style={{ padding: '16px 24px', fontSize: '13px', color: 'var(--color-slate-soft)', fontWeight: '600', textTransform: 'uppercase' }}>Type</th>
                <th style={{ padding: '16px 24px', fontSize: '13px', color: 'var(--color-slate-soft)', fontWeight: '600', textTransform: 'uppercase' }}>Floor</th>
                <th style={{ padding: '16px 24px', fontSize: '13px', color: 'var(--color-slate-soft)', fontWeight: '600', textTransform: 'uppercase' }}>Status</th>
                <th style={{ padding: '16px 24px', fontSize: '13px', color: 'var(--color-slate-soft)', fontWeight: '600', textTransform: 'uppercase', textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {rooms.map(room => (
                <tr key={room.id} style={{ borderBottom: '1px solid var(--color-line)' }}>
                  <td style={{ padding: '20px 24px' }}><span className="engraved-text" style={{ fontSize: '18px' }}>{room.roomNumber}</span></td>
                  <td style={{ padding: '20px 24px', color: 'var(--color-slate)' }}>{room.type}</td>
                  <td style={{ padding: '20px 24px', color: 'var(--color-slate)' }}>{room.floor}</td>
                  <td style={{ padding: '20px 24px' }}>
                    <div className={room.status === 'available' ? 'thread-status thread-available' : 'thread-status thread-booked'}>
                      {room.status}
                    </div>
                  </td>
                  <td style={{ padding: '20px 24px', textAlign: 'right' }}>
                    <button 
                      onClick={() => toggleStatus(room.id)}
                      className="btn-outline"
                      style={{ 
                        padding: '8px 16px', borderRadius: '6px', fontSize: '13px', fontWeight: '500', 
                        border: '1px solid var(--color-line)', cursor: 'pointer', background: 'transparent'
                      }}
                    >
                      Toggle Status
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const AdminBookings = () => (
    <div className="container fade-in">
      <div style={{ marginBottom: '40px' }}>
        <h1 style={{ fontSize: '36px' }}>Transaction History</h1>
        <p style={{ color: 'var(--color-slate)', fontSize: '16px', marginTop: '8px' }}>All booking records across the system.</p>
      </div>

      <div className="table-card">
        {bookings.length === 0 ? (
           <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--color-slate-soft)' }}>
             <p>No transactions found.</p>
           </div>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--color-line)', background: 'var(--color-canvas)' }}>
                <th style={{ padding: '16px 24px', fontSize: '13px', color: 'var(--color-slate-soft)', fontWeight: '600', textTransform: 'uppercase' }}>Ref Code</th>
                <th style={{ padding: '16px 24px', fontSize: '13px', color: 'var(--color-slate-soft)', fontWeight: '600', textTransform: 'uppercase' }}>Date</th>
                <th style={{ padding: '16px 24px', fontSize: '13px', color: 'var(--color-slate-soft)', fontWeight: '600', textTransform: 'uppercase' }}>Room No</th>
                <th style={{ padding: '16px 24px', fontSize: '13px', color: 'var(--color-slate-soft)', fontWeight: '600', textTransform: 'uppercase' }}>Student ID</th>
                <th style={{ padding: '16px 24px', fontSize: '13px', color: 'var(--color-slate-soft)', fontWeight: '600', textTransform: 'uppercase', textAlign: 'right' }}>Amount Paid</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map(b => (
                <tr key={b.id} style={{ borderBottom: '1px solid var(--color-line)' }}>
                  <td style={{ padding: '20px 24px' }}><span className="engraved-text">{b.id}</span></td>
                  <td style={{ padding: '20px 24px', color: 'var(--color-slate)' }}>{b.date}</td>
                  <td style={{ padding: '20px 24px', color: 'var(--color-ink-navy)', fontWeight: '600' }}>{b.room.roomNumber}</td>
                  <td style={{ padding: '20px 24px', color: 'var(--color-slate)' }}>{b.student?.admissionNumber || 'N/A'}</td>
                  <td style={{ padding: '20px 24px', textAlign: 'right', fontWeight: '600', color: 'var(--color-brass)' }}>${b.total.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );

  return (
    <>
      <div style={{ position: 'relative' }}>
        {(currentScreen !== 'auth') && <TopNav />}
        
        {currentScreen === 'auth' && <AuthScreen />}
        
        {currentScreen === 'student-main' && activeTab === 'home' && <StudentHome />}
        {currentScreen === 'student-main' && activeTab === 'history' && <StudentHistory />}
        {currentScreen === 'student-main' && activeTab === 'profile' && <StudentProfile />}
        
        {currentScreen === 'student-room' && <StudentRoomDetail />}
        {currentScreen === 'student-payment' && <StudentPayment />}
        {currentScreen === 'student-confirm' && <StudentConfirm />}

        {currentScreen === 'admin-main' && activeTab === 'overview' && <AdminOverview />}
        {currentScreen === 'admin-main' && activeTab === 'rooms' && <AdminRooms />}
        {currentScreen === 'admin-main' && activeTab === 'bookings' && <AdminBookings />}
        {currentScreen === 'admin-main' && activeTab === 'profile' && <StudentProfile />}
      </div>
    </>
  );
}
