import React, { useState } from "react";
import { zones } from "../data/zones.js";

export default function AddAssetPanel({ onAddAsset }) {
  const [assetId, setAssetId] = useState("");
  const [zoneId, setZoneId] = useState("");
  const [risk, setRisk] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!assetId || !zoneId || !risk) return;

    // Pass data up to App.jsx
    onAddAsset({ assetId, zoneId, risk });

    // Clear form for next entry
    setAssetId("");
    setZoneId("");
    setRisk("");
  };

  return (
    <div className="add-asset-panel">
      <h2>ADD NEW ASSET</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Asset ID (SN-)</label>
          <input
            type="text"
            placeholder="e.g., SN-11000"
            value={assetId}
            onChange={(e) => setAssetId(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Zone ID</label>
          <select
            value={zoneId}
            onChange={(e) => setZoneId(e.target.value)}
            required
          >
            <option value="" disabled>
              Select Zone...
            </option>
            {zones.map((z) => (
              <option key={z.id} value={z.id}>
                {z.id}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Risk Category</label>
          <select
            value={risk}
            onChange={(e) => setRisk(e.target.value)}
            required
          >
            <option value="" disabled>
              Select Risk...
            </option>
            <option value="Explosive">Explosive</option>
            <option value="Poisonous Chemical">Poisonous Chemical</option>
            <option value="Inflammable">Inflammable</option>
          </select>
        </div>

        <button type="submit" className="action-btn amber-btn submit-asset-btn">
          ADD ASSET TO DATABASE
        </button>
      </form>
    </div>
  );
}
