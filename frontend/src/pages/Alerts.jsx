import Shell from "../Shell";

import { useState } from "react";

const initialAlerts = [
  {
    id: 1,
    title: "Suspicious URL Pattern Detected",
    category: "Phishing",
    severity: "High",
    description:
      "The URL scanner detected suspicious patterns in a submitted website address.",
    time: "Today, 10:30 AM",
    read: false,
  },
  {
    id: 2,
    title: "Unusual Login Activity",
    category: "Account Security",
    severity: "Critical",
    description:
      "An unusual login event was recorded. Review your account activity.",
    time: "Today, 09:15 AM",
    read: false,
  },
  {
    id: 3,
    title: "Security Update Recommended",
    category: "System Security",
    severity: "Medium",
    description:
      "A software update is recommended to improve your device security.",
    time: "Yesterday, 04:20 PM",
    read: true,
  },
  {
    id: 4,
    title: "Potential Phishing Message",
    category: "Phishing",
    severity: "High",
    description:
      "A suspicious message may be attempting to collect confidential information.",
    time: "Yesterday, 11:45 AM",
    read: false,
  },
  {
    id: 5,
    title: "Network Security Notice",
    category: "Network",
    severity: "Low",
    description:
      "A general network security notification is available for review.",
    time: "20 Dec 2026, 02:10 PM",
    read: true,
  },
  {
    id: 6,
    title: "Password Security Reminder",
    category: "Account Security",
    severity: "Medium",
    description:
      "Review your account security settings and enable multi-factor authentication.",
    time: "19 Dec 2026, 01:30 PM",
    read: true,
  },
];

function Alerts() {
  const [alerts, setAlerts] = useState(initialAlerts);
  const [severity, setSeverity] = useState("All");
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  const unreadCount = alerts.filter((alert) => !alert.read).length;

  const filteredAlerts = alerts.filter((alert) => {
    const matchesSeverity =
      severity === "All" || alert.severity === severity;

    const matchesCategory =
      category === "All" || alert.category === category;

    const matchesSearch =
      alert.title.toLowerCase().includes(search.toLowerCase()) ||
      alert.description.toLowerCase().includes(search.toLowerCase());

    return matchesSeverity && matchesCategory && matchesSearch;
  });

  const markAsRead = (id) => {
    setAlerts((previous) =>
      previous.map((alert) =>
        alert.id === id ? { ...alert, read: true } : alert
      )
    );
  };

  const markAllAsRead = () => {
    setAlerts((previous) =>
      previous.map((alert) => ({ ...alert, read: true }))
    );
  };

  const dismissAlert = (id) => {
    setAlerts((previous) =>
      previous.filter((alert) => alert.id !== id)
    );
  };

  return (
    <Shell>

      <main className="alerts-main">
        <header className="alerts-header">
          <div>
            <p>SECURITY MONITORING CENTER</p>
            <h1>Security Alerts</h1>
          </div>

          <div className="alerts-header-status">
            {unreadCount} Unread Alerts
          </div>
        </header>

        <section className="alerts-stats">
          <div className="alert-stat-card">
            <span>Total Alerts</span>
            <strong>{alerts.length}</strong>
          </div>

          <div className="alert-stat-card">
            <span>Unread Alerts</span>
            <strong>{unreadCount}</strong>
          </div>

          <div className="alert-stat-card">
            <span>Critical Alerts</span>
            <strong>
              {alerts.filter((a) => a.severity === "Critical").length}
            </strong>
          </div>

          <div className="alert-stat-card">
            <span>High Severity</span>
            <strong>
              {alerts.filter((a) => a.severity === "High").length}
            </strong>
          </div>
        </section>

        <section className="alerts-toolbar">
          <div>
            <h2>Notification Center</h2>
            <p>Review and manage your security notifications.</p>
          </div>

          <button onClick={markAllAsRead}>
            Mark All as Read
          </button>
        </section>

        <section className="alerts-filters">
          <input
            type="text"
            placeholder="Search alerts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={severity}
            onChange={(e) => setSeverity(e.target.value)}
          >
            <option value="All">All Severity</option>
            <option value="Critical">Critical</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="Phishing">Phishing</option>
            <option value="Account Security">Account Security</option>
            <option value="System Security">System Security</option>
            <option value="Network">Network</option>
          </select>
        </section>

        <section className="alerts-list">
          {filteredAlerts.length > 0 ? (
            filteredAlerts.map((alert) => (
              <article
                className={`alert-card ${!alert.read ? "unread" : ""}`}
                key={alert.id}
              >
                <div className={`alert-icon ${alert.severity.toLowerCase()}`}>
                  {alert.severity === "Critical"
                    ? "CRT"
                    : alert.severity === "High"
                    ? "HIGH"
                    : alert.severity === "Medium"
                    ? "MED"
                    : "INFO"}
                </div>

                <div className="alert-content">
                  <div className="alert-title-row">
                    <h3>{alert.title}</h3>
                    {!alert.read && <span className="unread-dot">NEW</span>}
                  </div>

                  <p>{alert.description}</p>

                  <div className="alert-meta">
                    <span>{alert.category}</span>
                    <span>•</span>
                    <span>{alert.time}</span>
                  </div>
                </div>

                <div className="alert-right">
                  <span className={`alert-severity ${alert.severity.toLowerCase()}`}>
                    {alert.severity}
                  </span>

                  <div className="alert-actions">
                    {!alert.read && (
                      <button onClick={() => markAsRead(alert.id)}>
                        Mark Read
                      </button>
                    )}

                    <button
                      className="dismiss-button"
                      onClick={() => dismissAlert(alert.id)}
                    >
                      Dismiss
                    </button>
                  </div>
                </div>
              </article>
            ))
          ) : (
            <div className="alerts-empty">
              <span>ALT</span>
              <h3>No alerts found</h3>
              <p>Try changing your search or filters.</p>
            </div>
          )}
        </section>

        <p className="alerts-disclaimer">
          Demo notification data is displayed in this version.
          Alerts are not yet connected to a live monitoring service.
        </p>
      </main>
    </Shell>
  );
}

export default Alerts;