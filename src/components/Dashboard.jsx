import React, { useState, useEffect } from 'react';
import { ShieldAlert, MapPin, AlertTriangle, ShieldCheck } from 'lucide-react';
import LiveMap from '../LiveMap';

export default function Dashboard() {

  const [safetyScore, setSafetyScore] = useState(90);

  const recentReports = [
    { id: 1, type: "Suspicious Activity", time: "10 min ago", distance: "0.2 km", risk: "medium" },
    { id: 2, type: "Poor Lighting", time: "1 hour ago", distance: "0.5 km", risk: "low" },
    { id: 3, type: "Verbal Harassment", time: "3 hours ago", distance: "1.1 km", risk: "high" },
  ];

  useEffect(() => {

    const reportCount = recentReports.length;

    let score = 90 - (reportCount * 10);

    if (score < 30) score = 30;

    setSafetyScore(score);

  }, []);

  const scoreColor =
    safetyScore > 70
      ? "#10B981"
      : safetyScore > 50
      ? "#F59E0B"
      : "#EF4444";

  const scoreText =
    safetyScore > 70
      ? "Area looks safe"
      : safetyScore > 50
      ? "Moderate risk area"
      : "High risk area";

  return (
    <div className="dashboard-container slide-up">
      <header style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>Welcome Back</h2>
        <p style={{ color: 'var(--color-text-muted)' }}>Stay alert and safe around your area.</p>
      </header>

      {/* Safety Score Card */}
      <section className="glass-panel" style={{ padding: '1.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
        <div style={{ position: 'relative', width: '80px', height: '80px' }}>
          <svg viewBox="0 0 36 36" style={{ width: '100%', height: '100%', transform: 'rotate(-90deg)' }}>
            <path
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="#E5E7EB"
              strokeWidth="3"
            />
            <path
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke={scoreColor}
              strokeWidth="3"
              strokeDasharray={`${safetyScore}, 100`}
              style={{ transition: 'stroke-dasharray 1s ease-out' }}
            />
          </svg>
          <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
            <span style={{ fontSize: '1.25rem', fontWeight: '700' }}>{safetyScore}</span>
          </div>
        </div>

        <div>
          <h3 style={{ fontSize: '1.125rem', marginBottom: '0.25rem' }}>
            {safetyScore > 70 ? "Good Safety Score" : safetyScore > 50 ? "Moderate Safety Score" : "Danger Zone"}
          </h3>

          <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', display: 'flex', alignItems:'center', gap:'0.25rem' }}>
            <ShieldCheck size={16} color={scoreColor}/> 
            {scoreText}
          </p>
        </div>
      </section>

      {/* Live Map */}
      <section style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3 style={{ fontSize: '1.125rem' }}>Live Area Map</h3>
          <button style={{ background: 'none', border:'none', color:'var(--color-primary)', fontWeight:'600', cursor:'pointer' }}>View All</button>
        </div>

        <div className="glass-panel" style={{ height: '250px', width: '100%', overflow: 'hidden', position: 'relative', padding: 0 }}>
          <LiveMap />
        </div>
      </section>

      {/* Recent Reports */}
      <section>
        <h3 style={{ fontSize: '1.125rem', marginBottom: '1rem' }}>Recent Reports Nearby</h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {recentReports.map(report => (
            <div key={report.id} className="glass-panel" style={{ padding: '1rem', display: 'flex', alignItems: 'flex-start', gap: '1rem', borderLeft: report.risk === 'high' ? '4px solid var(--color-danger)' : report.risk === 'medium' ? '4px solid var(--color-warning)' : '4px solid transparent' }}>
              
              <div style={{ padding: '0.5rem', backgroundColor: 'var(--color-surface-hover)', borderRadius: 'var(--radius-md)' }}>
                {report.risk === 'high'
                  ? <ShieldAlert size={20} color="var(--color-danger)" />
                  : <AlertTriangle size={20} color="var(--color-warning)" />}
              </div>

              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                  <h4 style={{ fontSize: '0.9rem', fontWeight: '600' }}>{report.type}</h4>
                  <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{report.time}</span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                  <MapPin size={12} /> {report.distance} away
                </div>
              </div>

            </div>
          ))}
        </div>

      </section>

    </div>
  );
}