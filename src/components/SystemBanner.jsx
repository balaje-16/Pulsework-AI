
import { useEffect, useState } from "react";
import "./SystemBanner.css";

function SystemBanner({
  appName = "PulseWorks-AI",
  environment = import.meta.env.MODE,
  status = "operational",
}) {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const statusMessages = {
    operational: {
      title: "System Operational",
      message: "All systems are running normally.",
    },
    maintenance: {
      title: "Scheduled Maintenance",
      message: "Some services may be temporarily unavailable.",
    },
    offline: {
      title: "System Offline",
      message: "The system is currently unavailable.",
    },
  };

  const currentStatus =
    statusMessages[status] || statusMessages.offline;

  return (
    <div className={`system-banner ${status}`}>
      <div className="banner-header">
        <h2>{appName}</h2>
        <span className="environment">
          {environment.toUpperCase()}
        </span>
      </div>

      <div className="banner-content">
        <span className="status-indicator"></span>
        <div>
          <h3>{currentStatus.title}</h3>
          <p>{currentStatus.message}</p>
        </div>
      </div>

      <div className="banner-footer">
        <span>Status: {status.toUpperCase()}</span>
        <span>{currentTime.toLocaleString()}</span>
      </div>
    </div>
  );
}

export default SystemBanner;
