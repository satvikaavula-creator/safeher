import React, { useState, useEffect } from 'react';
import { TriangleAlert, ShieldCheck } from 'lucide-react';

export default function SmartAlertPopup() {

  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {

    const showTimer = setTimeout(() => {
      if (window.location.pathname === "/") {
        setIsVisible(true);
      }
    }, 6000);

    return () => clearTimeout(showTimer);

  }, []);

  // AUTO SOS if user doesn't respond
  useEffect(() => {

    if (!isVisible) return;

    const autoSOS = setTimeout(() => {

      window.location.href = "/sos?auto=true";

    }, 10000); // 10 seconds

    return () => clearTimeout(autoSOS);

  }, [isVisible]);

  if (!isVisible) return null;

  return (

    <div style={{
      position:'fixed',
      top:0,left:0,right:0,bottom:0,
      background:'rgba(0,0,0,0.4)',
      backdropFilter:'blur(4px)',
      display:'flex',
      justifyContent:'center',
      alignItems:'center',
      zIndex:999
    }}>

      <div className="glass-panel slide-up" style={{
        background:"white",
        padding:"2rem",
        borderRadius:"16px",
        width:"320px",
        textAlign:"center"
      }}>

        <div style={{
          width:"64px",
          height:"64px",
          margin:"0 auto 1rem",
          borderRadius:"50%",
          background:"rgba(239,68,68,0.1)",
          display:"flex",
          alignItems:"center",
          justifyContent:"center"
        }}>
          <TriangleAlert size={32} color="red"/>
        </div>

        <h3>Are you safe?</h3>

        <p style={{fontSize:"0.9rem",marginBottom:"1.5rem"}}>
        High risk area detected. If no response in 10 seconds,
        SOS will activate automatically.
        </p>

        <div style={{display:"flex",flexDirection:"column",gap:"10px"}}>

          {/* SAFE BUTTON */}
          <button
            onClick={() => setIsVisible(false)}
            className="btn"
          >
            <ShieldCheck size={18}/> Yes I am safe
          </button>

          {/* SEND ALERT */}
          <button
            onClick={() => {
              setIsVisible(false);
              window.location.href="/sos?auto=true";
            }}
            className="btn btn-primary"
            style={{background:"red"}}
          >
            SEND ALERT
          </button>

        </div>

      </div>

    </div>

  );
}