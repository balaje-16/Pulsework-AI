
import { useState } from "react";
import SystemBanner from "../components/SystemBanner";
import "../App.css";

function SystemStatusPage() {
  const [status, setStatus] = useState("operational");

  return (
    <main className="app-container">
      <SystemBanner
        appName="PulseWorks-AI"
        environment={import.meta.env.MODE}
        status={status}
      />

      <section className="status-controls">
        <h3>System Status Controls</h3>
        <p>Change the system status to test the dynamic banner.</p>

        <div className="control-buttons">
          <button onClick={() => setStatus("operational")}>
            Operational
          </button>

          <button onClick={() => setStatus("maintenance")}>
            Maintenance
          </button>

          <button onClick={() => setStatus("offline")}>
            Offline
          </button>
        </div>
      </section>
    </main>
  );
}

export default SystemStatusPage;
