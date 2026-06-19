import { useEffect } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

function LiveMap() {

  useEffect(() => {

    if (!navigator.geolocation) {
      alert("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition((position) => {

      const lat = position.coords.latitude;
      const lon = position.coords.longitude;

      const map = L.map("map").setView([lat, lon], 15);

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap contributors"
      }).addTo(map);

      L.marker([lat, lon])
        .addTo(map)
        .bindPopup("📍 You are here")
        .openPopup();

    });

  }, []);

  return (
    <div
      id="map"
      style={{
        height: "250px",
        width: "100%",
        borderRadius: "16px"
      }}
    ></div>
  );
}

export default LiveMap;