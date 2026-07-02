import React from "react";

// 1. Properly step up out of the components folder to reach assets and data
import mapImage from "../assets/plant-map.png";
import { zones } from "../data/zones.js";

export default function MapView({ activeZones = [], pulsingZone = null }) {
  return (
    <div className="map-container">
      <img src={mapImage} alt="Plant Map" className="map-image" />

      {zones.map((z) => (
        <div
          key={z.id}
          // Highlight the zone if it's included in our active array
          className={`zone ${activeZones.includes(z.id) ? "active" : ""}`}
          style={{
            left: `${z.x}%`,
            top: `${z.y}%`,
            width: `${z.w}%`,
            height: `${z.h}%`,
          }}
        >
          {activeZones.includes(z.id) && (
            <span className="zone-label">{z.label}</span>
          )}
          {/* NEW: Render pulsing icon if this is the newly added zone */}
          {pulsingZone === z.id && <div className="pulsing-asset-icon">🦾</div>}
        </div>
      ))}
    </div>
  );
}
