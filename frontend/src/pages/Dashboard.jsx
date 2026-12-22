import UrlAnatomy from "../UrlAnatomy";
import Shell from "../Shell";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();
  const [scanCount, setScanCount] = useState(0);
  const [suspiciousCount, setSuspiciousCount] = useState(0);
  const [latestActivity, setLatestActivity] = useState(null);
  const [account, setAccount] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("cybershield_user") || "null");
    } catch {
      return null;
    }
  });

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        const sessionResponse = await fetch(
          "http://localhost/CyberShield-X/backend/api/session.php",
          { credentials: "include" }
        );
        const sessionData = await sessionResponse.json();
        if (sessionResponse.ok && sessionData.success && sessionData.user) {
          setAccount(sessionData.user);
          localStorage.setItem("cybershield_user", JSON.stringify(sessionData.user));
        }

        const response = await fetch(
          "http://localhost/CyberShield-X/backend/api/scan-history.php",
          { credentials: "include" }
        );
        const data = await response.json();
        if (!response.ok || !data.success) return;

        const scans = data.scans || [];
        setScanCount(scans.length);
        setSuspiciousCount(scans.filter((scan) =>
          ["high", "medium", "critical"].includes(String(scan.risk_level).toLowerCase())
        ).length);
        setLatestActivity(scans[0] || null);
      } catch {
        // Keep the dashboard usable if the history service is unavailable.
      }
    };

    loadDashboardData();
  }, []);

  const stats = [
    {
      icon: "URL",
      label: "Total URL Scans",
      value: String(scanCount),
      note: "Scans performed",
      color: "blue",
    },
    {
      icon: "RSK",
      label: "Suspicious URLs",
      value: String(suspiciousCount),
      note: "Potential risks detected",
      color: "red",
    },
    {
      icon: "ALT",
      label: "Security Alerts",
      value: "6",
      note: "Alerts recorded",
      color: "orange",
    },
    {
      icon: "SEC",
      label: "Security Activities",
      value: String(scanCount),
      note: "Activities recorded",
      color: "green",
    },
  ];

  const alerts = [
    {
      icon: "PH",
      title: "Beware of Phishing Attacks",
      description: "Always verify website links before entering personal details.",
      level: "Important",
      color: "orange",
    },
    {
      icon: "PW",
      title: "Strengthen Your Passwords",
      description: "Use unique and strong passwords for your accounts.",
      level: "Recommendation",
      color: "blue",
    },
    {
      icon: "UP",
      title: "Keep Software Updated",
      description: "Install trusted security updates regularly.",
      level: "Information",
      color: "green",
    },
  ];

  const activities = [
    {
      icon: "URL",
      title: "URL Scanner",
      description: latestActivity
        ? `Latest scan: ${latestActivity.scanned_url}`
        : "No scan activity recorded yet.",
      time: latestActivity?.scanned_at
        ? new Date(latestActivity.scanned_at).toLocaleString()
        : "Waiting for activity",
    },
    {
      icon: "EML",
      title: "Email Analyzer",
      description: "Review emails for phishing warning signals.",
      time: "Available now",
    },
    {
      icon: "AI",
      title: "Security Assistant",
      description: "Ask defensive cybersecurity questions.",
      time: "Available now",
    },
  ];

  return (
    <Shell>

      {/* MAIN CONTENT */}
      <main className="cs-main">

        {/* HEADER */}
        <header className="cs-header">
          <div>
            <div className="cs-breadcrumb">WORKSPACE / OVERVIEW</div>
            <h1>Security Dashboard</h1>
            <p>Monitor your digital security from one place.</p>
          </div>

          <div className="cs-header-right">
            <div className="cs-live-indicator">
              <span /> ACCOUNT
            </div>

            <div className="cs-user">
              <div className="cs-avatar">
                {(account?.full_name || "User").trim().charAt(0).toUpperCase()}
              </div>
              <div>
                <strong>{account?.full_name || "User"}</strong>
                <small>CyberShield Member</small>
              </div>
            </div>
          </div>
        </header>

        {/* WELCOME BANNER */}
        <section className="cs-welcome">
          <div className="cs-welcome-content">
            <span className="cs-welcome-tag">WELCOME TO CYBERSHIELD-X</span>
            <h2>Your Digital World.<br />Your Security. Our Priority.</h2>
            <p>
              Stay informed, identify potential online risks,
              and build safer digital habits.
            </p>

            <button
              className="cs-primary-button"
              onClick={() => navigate("/scanner")}
            >
              Scan a URL
            </button>
          </div>

          <UrlAnatomy />
        </section>

        {/* STATISTICS */}
        <section className="cs-section">
          <div className="cs-section-heading">
            <div>
              <h2>Security Overview</h2>
              <p>Your platform activity at a glance</p>
            </div>
            <span className="cs-demo-label">LIVE SCAN DATA</span>
          </div>

          <div className="cs-stats-grid">
            {stats.map((stat) => (
              <div className="cs-stat-card" key={stat.label}>
                <div className="cs-stat-top">
                  <span className={`cs-stat-icon ${stat.color}`}>
                    {stat.icon}
                  </span>
                  <span className="cs-stat-menu">•••</span>
                </div>

                <p className="cs-stat-label">{stat.label}</p>
                <h3>{stat.value}</h3>
                <span className="cs-stat-note">{stat.note}</span>
              </div>
            ))}
          </div>
        </section>

        {/* MONITORING AND ALERTS */}
        <section className="cs-content-grid">

          <div className="cs-panel cs-monitor-panel">
            <div className="cs-panel-heading">
              <div>
                <h2>Threat Monitoring</h2>
                <p>Overview of your security status</p>
              </div>
              <span className="cs-monitor-badge">
                <span /> DEMO
              </span>
            </div>

            <div className="cs-monitor-center">
              <div className="cs-monitor-graphic">SEC</div>
              <h3>Monitoring Dashboard Ready</h3>
              <p>
                Your security monitoring overview will
                update as you use the platform tools.
              </p>

              <div className="cs-monitor-progress">
                <span />
              </div>

              <small>Waiting for actual scan records</small>
            </div>

            <div className="cs-monitor-footer">
              <span>Platform status</span>
              <strong><i /> Ready for testing</strong>
            </div>
          </div>

          <div className="cs-panel">
            <div className="cs-panel-heading">
              <div>
                <h2>Security Alerts</h2>
                <p>Stay aware and stay protected</p>
              </div>
              <span className="cs-heading-icon">Alerts</span>
            </div>

            <div className="cs-alert-list">
              {alerts.map((alert) => (
                <div className="cs-alert-item" key={alert.title}>
                  <div className={`cs-alert-icon ${alert.color}`}>
                    {alert.icon}
                  </div>

                  <div className="cs-alert-text">
                    <h4>{alert.title}</h4>
                    <p>{alert.description}</p>
                    <span className={`cs-alert-level ${alert.color}`}>
                      {alert.level}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </section>

        {/* RECENT ACTIVITIES */}
        <section className="cs-panel cs-activity-panel">
          <div className="cs-panel-heading">
            <div>
              <h2>Recent Activities</h2>
              <p>Keep track of your security activities</p>
            </div>
            <span className="cs-history-label">ACTIVITY HISTORY</span>
          </div>

          <div className="cs-activity-list">
            {activities.map((activity) => (
              <div className="cs-activity-row" key={activity.title}>
                <div className="cs-activity-icon">{activity.icon}</div>
                <div className="cs-activity-info">
                  <h4>{activity.title}</h4>
                  <p>{activity.description}</p>
                </div>
                <span className="cs-activity-time">{activity.time}</span>
              </div>
            ))}
          </div>
        </section>

        {/* FOOTER */}
        <footer className="cs-footer">
          <span>© 2026 CyberShield-X. All rights reserved.</span>
          <span>Built for a safer digital world.</span>
        </footer>

      </main>
    </Shell>
  );
}

export default Dashboard;