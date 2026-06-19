import React, { useState } from 'react';
import { Camera, MapPin, Send } from 'lucide-react';

export default function ReportAreaForm() {
  const [submitted, setSubmitted] = useState(false);
  const [incidentType, setIncidentType] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!navigator.geolocation) {
      alert("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition((position) => {

      const lat = position.coords.latitude;
      const lon = position.coords.longitude;

      const reportData = {
        lat: lat,
        lon: lon,
        type: incidentType || "Unsafe Area"
      };

      let reports = JSON.parse(localStorage.getItem("unsafeReports")) || [];
      reports.push(reportData);

      localStorage.setItem("unsafeReports", JSON.stringify(reports));

      setSubmitted(true);

      setTimeout(() => {
        setSubmitted(false);
      }, 4000);

    });
  };

  return (
    <div className="report-container slide-up">
      <header style={{ marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>Report Incident</h2>
        <p style={{ color: 'var(--color-text-muted)' }}>Help keep the community safe by reporting unsafe locations.</p>
      </header>

      {submitted ? (
        <div className="glass-panel fade-in" style={{ padding: '2rem', textAlign: 'center', border: '1px solid var(--color-success)' }}>
          <div style={{ width: '64px', height: '64px', borderRadius: '50%', backgroundColor: 'rgba(16, 185, 129, 0.1)', display: 'flex', justifyContent: 'center', alignItems: 'center', margin: '0 auto 1rem' }}>
            <Send size={32} color="var(--color-success)" />
          </div>
          <h3 style={{ color: 'var(--color-success)', marginBottom: '0.5rem' }}>Report Submitted</h3>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>Thank you. Authorities have been notified and the map will be updated shortly.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="glass-panel" style={{ padding: '1.5rem' }}>
          <div className="form-group">
            <label className="form-label">Location</label>
            <div style={{ position: 'relative' }}>
              <MapPin size={18} color="var(--color-text-muted)" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
              <input type="text" className="form-input" style={{ paddingLeft: '2.5rem' }} placeholder="Select on map or type..." required defaultValue="Current Location" />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Incident Type</label>
            <select 
              className="form-input" 
              required 
              onChange={(e) => setIncidentType(e.target.value)}
            >
               <option value="" disabled selected>Select category...</option>
               <option value="Suspicious Activity">Suspicious Activity</option>
               <option value="Verbal Harassment">Verbal Harassment</option>
               <option value="Poor Lighting">Poor Lighting</option>
               <option value="Following/Stalking">Following/Stalking</option>
               <option value="Other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea className="form-textarea" rows="4" placeholder="Describe what happened..." required></textarea>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <button type="button" className="btn btn-outline" style={{ width: '100%', borderStyle: 'dashed', color: 'var(--color-text-muted)' }}>
              <Camera size={18} /> Add Photo / Video
            </button>
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
             Submit Report
          </button>
        </form>
      )}
    </div>
  );
}