import React, { useEffect, useState, useRef } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix marker icon issue with leaflet in React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

// Helper component to update map center
function ChangeMapCenter({ position }) {
  const map = useMap();
  useEffect(() => {
    if (position) {
      map.setView(position, map.getZoom());
    }
  }, [position, map]);
  return null;
}

function LiveTracking() {
  const [position, setPosition] = useState(null);

  useEffect(() => {
    // Function to get location from browser
    const updateLocation = () => {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            const { latitude, longitude } = pos.coords;
            setPosition([latitude, longitude]);
          },
          (err) => {
            console.error("Geolocation error:", err);
          }
        );
      } else {
        console.error("Geolocation not supported");
      }
    };

    // Update location immediately and then every 20 seconds
    updateLocation();
    const intervalId = setInterval(updateLocation, 20000);

    // Cleanup interval on unmount
    return () => clearInterval(intervalId);
  }, []);

  return (
    <div style={{ height: "100%", width: "100%" }}>
      {position && (
        <MapContainer center={position} zoom={15} style={{ height: "100%", width: "100%" }}>
          <ChangeMapCenter position={position} />
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://osm.org/copyright">OpenStreetMap</a> contributors'
          />
          <Marker position={position}>
            <Popup>Current Location</Popup>
          </Marker>
        </MapContainer>
      )}
      {!position && <div>Fetching your location...</div>}
    </div>
  );
}

export default LiveTracking;