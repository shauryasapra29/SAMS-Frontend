import { Box, AlertCircle, Info, XCircle, Loader2 } from "lucide-react"; // Using lucide-react for icons
export default function StatusCard({ status, assetId, zoneId }) {
  if (status === "LOCATING") {
    return (
      <div className="status-overlay">
        <div className="status-card loading">
          <Loader2 className="spinner" size={48} />
          <p>LOCATING ASSET...</p>
        </div>
      </div>
    );
  }

  if (status === "FOUND") {
    return (
      <div className="status-overlay">
        <div className="status-card success">
          <div className="precaution-badge">
            <AlertCircle size={14} /> PRECAUTION ALERT
          </div>
          <Box size={48} className="asset-icon" />
          <h3>ASSET FOUND</h3>
          <div className="details">
            <p>
              Asset: <b>{assetId}</b>
            </p>
            <p>
              Current Zone: <b>{zoneId}</b>{" "}
              <Info size={14} className="inline-icon" />
            </p>
            <p className="sub-detail">(Hygienic Assembly Area)</p>
          </div>
        </div>
      </div>
    );
  }

  if (status === "NOT_FOUND") {
    return (
      <div className="status-overlay">
        <div className="status-card error">
          <XCircle size={48} />
          <h3>NO ASSET FOUND</h3>
          <p>
            The serial number <b>{assetId}</b> does not match our records.
          </p>
          <button
            className="retry-btn"
            onClick={() => window.location.reload()}
          >
            RETRY SEARCH
          </button>
        </div>
      </div>
    );
  }

  return null;
}
