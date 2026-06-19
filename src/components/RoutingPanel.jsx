import React, { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-routing-machine";
import { Navigation } from "lucide-react";

export default function RoutingPanel() {

  const mapRef = useRef(null);
  const routingControlRef = useRef(null);
  const [destination, setDestination] = useState("");

  useEffect(() => {

    if (mapRef.current) return;

    const map = L.map("routeMap").setView([17.385, 78.4867], 13);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap contributors"
    }).addTo(map);

    mapRef.current = map;

  }, []);

  const findRoute = async () => {

    if (!destination) {
      alert("Enter destination");
      return;
    }

    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?q=${destination}&format=json`
    );

    const data = await res.json();

    if (!data.length) {
      alert("Location not found");
      return;
    }

    const destLat = data[0].lat;
    const destLon = data[0].lon;

    navigator.geolocation.getCurrentPosition((pos) => {

      const userLat = pos.coords.latitude;
      const userLon = pos.coords.longitude;

      if (routingControlRef.current) {
        mapRef.current.removeControl(routingControlRef.current);
      }

      routingControlRef.current = L.Routing.control({
  waypoints: [
    L.latLng(userLat, userLon),
    L.latLng(destLat, destLon)
  ],
  routeWhileDragging: false,
  addWaypoints: false,
  draggableWaypoints: false,
  showAlternatives: false,
  lineOptions: {
    styles: [{ color: "#E63946", weight: 5 }]
  }
}).addTo(mapRef.current);

    });

  };

  return (
    <div style={{ padding: "20px" }}>

      <h2>Find Safe Route</h2>

      <input
        type="text"
        placeholder="Enter destination"
        value={destination}
        onChange={(e) => setDestination(e.target.value)}
        style={{
          width: "100%",
          padding: "10px",
          marginTop: "10px",
          marginBottom: "10px"
        }}
      />

      <button
        onClick={findRoute}
        style={{
          padding: "10px 15px",
          backgroundColor: "#E63946",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer"
        }}
      >
        <Navigation size={18}/> Find Route
      </button>

      <div
        id="routeMap"
        style={{
          height: "400px",
          width: "100%",
          marginTop: "20px",
          borderRadius: "12px"
        }}
      ></div>

    </div>
  );
}