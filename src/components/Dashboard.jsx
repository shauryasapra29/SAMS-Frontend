import React from "react";
import {
  Search,
  PlusSquare,
  Settings,
  LayoutDashboard,
  Package,
  FileText,
} from "lucide-react";

export default function Dashboard({ onNavigate }) {
  return (
    <div className="dashboard-layout">
      {/* Top Banner */}
      <div className="dashboard-header">
        <h1>Smart Asset Management System</h1>
      </div>

      <div className="dashboard-body">
        {/* Sidebar */}
        <aside className="sidebar">
          <nav>
            <button className="nav-item active">
              <LayoutDashboard size={18} /> Dashboard
            </button>
            <button className="nav-item" onClick={() => onNavigate("retrieve")}>
              <Search size={18} /> Search
            </button>
            <button className="nav-item">
              <Package size={18} /> Inventory
            </button>
            <button className="nav-item">
              <FileText size={18} /> Reports
            </button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="workplace">
          <h2>Workplace</h2>
          <div className="action-cards">
            {/* Card 1: Retrieve Asset (Links to your map) */}
            <div
              className="action-card primary"
              onClick={() => onNavigate("retrieve")}
            >
              <Search className="card-icon" size={48} />
              <h3>Retrieve An Asset</h3>
              <p>Locate and track assets instantly on the 3D/2D floor map.</p>
            </div>

            {/* Card 2: Add Asset */}
            <div className="action-card" onClick={() => onNavigate("add")}>
              <PlusSquare className="card-icon" size={48} />
              <h3>Add A New Asset</h3>
              <p>Register new high-value assets securely into the system.</p>
            </div>

            {/* Card 3: Update Asset */}
            <div
              className="action-card"
              onClick={() => alert("Update Details module coming soon!")}
            >
              <Settings className="card-icon" size={48} />
              <h3>Update Asset Details</h3>
              <p>
                Modify asset attributes, maintenance records, and precautions.
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
