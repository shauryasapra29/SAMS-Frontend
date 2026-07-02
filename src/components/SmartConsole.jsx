import React, { useState } from "react";
import { Search, AlertTriangle, Crosshair, Map } from "lucide-react";

export default function SmartConsole({ onSearch, onFilterRisk }) {
  const [activeMode, setActiveMode] = useState("locate"); // 'locate' or 'analyze'
  const [inputValue, setInputValue] = useState("");

  const handleLocateSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) onSearch(inputValue.trim());
  };

  const handleRiskSelect = (e) => {
    const risk = e.target.value;
    setInputValue(risk);
    if (risk) onFilterRisk(risk);
  };

  return (
    <div className="smart-console-container">
      {/* The Mode Toggle Tabs */}
      <div className="console-tabs">
        <button
          className={`tab-btn ${activeMode === "locate" ? "active" : ""}`}
          onClick={() => setActiveMode("locate")}
        >
          <Crosshair size={16} /> Locate Asset
        </button>
        <button
          className={`tab-btn ${
            activeMode === "analyze" ? "active-amber" : ""
          }`}
          onClick={() => setActiveMode("analyze")}
        >
          <AlertTriangle size={16} /> Analyze Risks
        </button>
      </div>

      {/* The Dynamic Input Area */}
      <div className="console-body">
        {activeMode === "locate" ? (
          <form className="console-form" onSubmit={handleLocateSubmit}>
            <div className="input-group">
              <Search size={18} className="input-icon" />
              <input
                type="text"
                placeholder="Enter Serial Number (e.g., SN-12345)..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                autoFocus
              />
            </div>
            <button type="submit" className="action-btn blue-btn">
              LOCATE
            </button>
          </form>
        ) : (
          <div className="console-form">
            <div className="input-group amber-focus">
              <AlertTriangle size={18} className="input-icon amber-text" />
              <select
                className="risk-dropdown"
                value={inputValue}
                onChange={handleRiskSelect}
              >
                <option value="">Select a Risk Category to Highlight...</option>
                <option value="Explosive">💥 Explosive</option>
                <option value="Poisonous Chemical">
                  ☠️ Poisonous Chemical
                </option>
                <option value="Inflammable">🔥 Inflammable</option>
              </select>
            </div>
            <button
              className="action-btn amber-btn"
              onClick={() => onFilterRisk(inputValue)}
              disabled={!inputValue}
            >
              HIGHLIGHT ZONES
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
