import { useState } from "react";
import SmartConsole from "./components/SmartConsole"; // Correctly imported
import MapView from "./components/MapView";
import StatusCard from "./components/StatusCard";
import Dashboard from "./components/Dashboard";
import AddAssetPanel from "./components/AddAssetPanel"; // NEW IMPORT
import { assetsDB } from "./data/assets";
import { ArrowLeft, Search } from "lucide-react";
import "./App.css";

export default function App() {
  const [currentView, setCurrentView] = useState("dashboard"); // "dashboard", "retrieve", or "add"
  const [status, setStatus] = useState("SEARCH");
  const [activeZones, setActiveZones] = useState([]); // Array state
  const [assetId, setAssetId] = useState("");
  const [addedAsset, setAddedAsset] = useState(null); // NEW: State to track newly added assets for the UI success message

  // --- EXISTING RETRIEVE LOGIC ---
  const handleSearch = (id) => {
    setAssetId(id);
    setStatus("LOCATING");
    setActiveZones([]);

    setTimeout(() => {
      const asset = assetsDB.find((a) => a.assetId === id);

      if (asset) {
        setActiveZones([asset.zoneId]);
        setStatus("FOUND");
      } else {
        setStatus("NOT_FOUND");
      }
    }, 1200);
  };

  const handleFilterRisk = (risk) => {
    setStatus("LOCATING");
    setActiveZones([]);

    setTimeout(() => {
      const matchedAssets = assetsDB.filter((a) => a.risk === risk);

      if (matchedAssets.length > 0) {
        const zonesToHighlight = [
          ...new Set(matchedAssets.map((a) => a.zoneId)),
        ];
        setActiveZones(zonesToHighlight);
        setStatus("RISK_FOUND");
      } else {
        setStatus("NOT_FOUND");
      }
    }, 800);
  };

  // --- NEW ADD ASSET LOGIC ---
  const handleAddNewAsset = (newAsset) => {
    // 1. Add to our "database" (This mutates the array for the current session)
    assetsDB.push(newAsset);

    // 2. Trigger Success UI
    setAddedAsset(newAsset);
    setActiveZones([newAsset.zoneId]); // Highlight the zone on the map

    // 3. Clear the success message after 4 seconds
    setTimeout(() => {
      setAddedAsset(null);
      setActiveZones([]);
    }, 4000);
  };

  if (currentView === "dashboard") {
    return <Dashboard onNavigate={setCurrentView} />;
  }

  return (
    <div className="app-container">
      <header className="header-section relative">
        <button
          className="back-btn"
          onClick={() => {
            setCurrentView("dashboard");
            setStatus("SEARCH");
            setActiveZones([]); // FIXED: Uses the new array state
            setAddedAsset(null);
          }}
        >
          <ArrowLeft size={18} /> Back to Dashboard
        </button>

        <h1>Smart Asset Management System</h1>

        {/* Render Console ONLY in Retrieve Mode */}
        {currentView === "retrieve" && (
          <SmartConsole
            onSearch={handleSearch}
            onFilterRisk={handleFilterRisk}
          />
        )}
        {/* Render Navigation & Success Toast in Add Mode */}
        {currentView === "add" && (
          <div className="add-mode-header">
            <button
              className="secondary-nav-btn"
              onClick={() => setCurrentView("retrieve")}
            >
              <Search size={16} /> Go to Retrieve Mode
            </button>

            {addedAsset && (
              <div className="success-toast">
                ✅ SUCCESS: New Asset {addedAsset.assetId} Added to Database
              </div>
            )}
          </div>
        )}
      </header>

      <main className="map-section">
        {/* Pass pulsingZone prop only if we just added an asset */}
        <MapView
          activeZones={activeZones}
          pulsingZone={addedAsset ? addedAsset.zoneId : null}
        />

        {/* Retrieve Mode Overlay */}
        {currentView === "retrieve" && status === "FOUND" && (
          <StatusCard
            status={status}
            assetId={assetId}
            zoneId={activeZones[0]}
          />
        )}
        {currentView === "retrieve" && status === "NOT_FOUND" && (
          <StatusCard status={status} assetId={assetId} />
        )}

        {/* Add Mode Overlay Form */}
        {currentView === "add" && (
          <AddAssetPanel onAddAsset={handleAddNewAsset} />
        )}
      </main>
    </div>
  );
}
