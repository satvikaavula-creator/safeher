import React, { useState, useRef, useEffect } from "react";
import { Phone, CheckCircle2 } from "lucide-react";

export default function EmergencySOS() {

  const [activated, setActivated] = useState(false);

  const videoRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const recordedChunksRef = useRef([]);

  const emergencyContacts = [
    "+919550968629"
  ];

  // AUTO SOS WHEN COMING FROM SMART ALERT
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("auto") === "true") {
      startSOS();
    }
  }, []);

  // Popup
  const confirmSafety = () => {

    const result = window.confirm(
      "Are you safe?\n\nPress OK if you are safe.\nPress Cancel to SEND ALERT."
    );

    if (!result) {
      startSOS();
    } else {
      alert("Glad you are safe!");
    }

  };

  // SOS LOGIC
  const startSOS = async () => {

    setActivated(true);

    // LOCATION
    if (navigator.geolocation) {

      navigator.geolocation.getCurrentPosition(async (position) => {

        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        const locationLink = `https://maps.google.com/?q=${lat},${lon}`;

        console.log("SOS Location:", lat, lon);

        emergencyContacts.forEach(async (number) => {

          try {
            await fetch("http://localhost:5000/send-sos", {
              method: "POST",
              headers: {
                "Content-Type": "application/json"
              },
              body: JSON.stringify({
                lat,
                lon,
                phone: number
              })
            });
          } catch (err) {
            console.error("SMS error:", err);
          }

        });

        alert(`SOS Activated!\nLocation:\n${locationLink}`);

      });

    }

    // CAMERA + MIC
    try {

      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true
      });

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }

      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;

      recordedChunksRef.current = [];

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          recordedChunksRef.current.push(event.data);
        }
      };

      recorder.start();

      console.log("Recording started");

    } catch (err) {

      console.error("Camera error:", err);

    }

  };

  const handleCancel = () => {

    setActivated(false);

    if (mediaRecorderRef.current) {

      mediaRecorderRef.current.stop();

      mediaRecorderRef.current.onstop = () => {

        const blob = new Blob(recordedChunksRef.current, {
          type: "video/webm"
        });

        const url = URL.createObjectURL(blob);

        const a = document.createElement("a");
        a.href = url;
        a.download = "safeher_sos_recording.webm";
        a.click();

        URL.revokeObjectURL(url);

      };

    }

  };

  return (
    <div
      style={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "1rem"
      }}
    >

      <h2 style={{ color: "#E63946" }}>Emergency SOS</h2>

      {activated && (
        <video
          ref={videoRef}
          autoPlay
          muted
          style={{
            width: "90%",
            borderRadius: "10px",
            marginBottom: "20px"
          }}
        />
      )}

      <button
        onClick={confirmSafety}
        style={{
          width: "140px",
          height: "140px",
          borderRadius: "50%",
          backgroundColor: activated ? "#10B981" : "#E63946",
          color: "white",
          border: "none",
          fontSize: "20px",
          cursor: "pointer"
        }}
      >

        {activated ? (
          <>
            <CheckCircle2 size={40} />
            SENT
          </>
        ) : (
          <>
            <Phone size={40} />
            SOS
          </>
        )}

      </button>

      {activated && (
        <button
          onClick={handleCancel}
          style={{ marginTop: "20px" }}
        >
          Cancel Alert
        </button>
      )}

    </div>
  );
}