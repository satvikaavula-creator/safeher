import LiveMap from "./LiveMap";
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Home, AlertCircle, Phone, Navigation } from 'lucide-react';
import Dashboard from './components/Dashboard';
import EmergencySOS from './components/EmergencySOS';
import ReportAreaForm from './components/ReportAreaForm';
import RoutingPanel from './components/RoutingPanel';
import SmartAlertPopup from './components/SmartAlertPopup';
import './App.css';

function NavigationBar() {
  const location = useLocation();
  
  const navItems = [
    { path: '/', icon: <Home size={24} />, label: 'Home' },
    { path: '/sos', icon: <Phone size={24} />, label: 'SOS', isEmergency: true },
    { path: '/report', icon: <AlertCircle size={24} />, label: 'Report' },
    { path: '/route', icon: <Navigation size={24} />, label: 'Route' },
  ];

  return (
    <nav className="bottom-nav glass-panel">
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        return (
          <Link
            key={item.path}
            to={item.path}
            className={`nav-item ${isActive ? 'active' : ''} ${item.isEmergency ? 'emergency-nav-item' : ''}`}
          >
            <div className="nav-icon-container">
              {item.icon}
            </div>
            <span className="nav-label">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

function App() {
  return (
    <Router>
      <div className="app-layout">
        <header className="app-header glass-panel">
          <div className="logo-container">
            <div className="logo-dot"></div>
            <h1>SafeHer</h1>
          </div>
          <div className="profile-btn">
            <img src="https://ui-avatars.com/api/?name=User&background=F3F4F6&color=111827" alt="Profile" />
          </div>
        </header>
        
        <main className="main-content">
          <Routes>

            {/* Dashboard with Live Map */}
            <Route path="/" element={<Dashboard mapComponent={<LiveMap />} />} />

            <Route path="/sos" element={<EmergencySOS />} />
            <Route path="/report" element={<ReportAreaForm />} />
            <Route path="/route" element={<RoutingPanel />} />

          </Routes>
        </main>
        
        <SmartAlertPopup />
        <NavigationBar />
      </div>
    </Router>
  );
}

export default App;