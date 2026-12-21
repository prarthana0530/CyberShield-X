
import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const activities = [
    {
      icon: "🔍",
      title: "URL Scan Completed",
      description: "A submitted URL was checked",
      time: "10 minutes ago",
      status: "Completed"
    },
    {
      icon: "🔐",
      title: "Password Security",
      description: "Password strength assessment",
      time: "30 minutes ago",
      status: "Completed"
    },
    {
      icon: "🛡️",
      title: "Security Awareness",
      description: "Cybersecurity information viewed",
      time: "1 hour ago",
      status: "Viewed"
    }
  ];

  const alerts = [
    {
      title: "Stay Alert Against Phishing",
      description: "Always verify links before opening them.",
      severity: "Important"
    },
    {
      title: "Password Security Reminder",
      description: "Use unique passwords for different accounts.",
      severity: "Recommendation"
    },
    {
      title: "Security Update",
      description: "Keep your applications updated.",
      severity: "Information"
    }
  ];

  return (
    <div className="dashboard-container">

      {/* SIDEBAR */}

      <aside className="sidebar">

        <div className="dashboard-brand">
          <span>🛡️</span>
          <h2>CyberShield<span>-X</span></h2>
        </div>

        <p className="sidebar-label">MAIN MENU</p>

        <nav className="sidebar-nav">

          <Link to="/dashboard" className="nav-item active">
            <span>▦</span> Dashboard
          </Link>

          <Link to="/scanner" className="nav-item">
            <span>🔍</span> URL Scanner
          </Link>

          <Link to="/password-checker" className="nav-item">
            <span>🔐</span> Password Checker
          </Link>

          <Link to="/threats" className="nav-item">
            <span>⚠️</span> Threat Information
          </Link>

          <Link to="/alerts" className="nav-item">
            <span>🔔</span> Security Alerts
          </Link>

          <Link to="/reports" className="nav-item">
            <span>📊</span> Security Reports
          </Link>

        </nav>

        <div className="sidebar-bottom">

          <p className="sidebar-label">ACCOUNT</p>

          <button
            className="nav-item sidebar-button"
            onClick={() => navigate("/profile")}
          >
            <span>👤</span> My Profile
          </button>

          <button
            className="nav-item sidebar-button logout"
            onClick={() => navigate("/")}
          >
            <span>↪</span> Logout
          </button>

        </div>

        <div className="sidebar-footer">
          CyberShield-X v1.0
        </div>

      </aside>

      {/* MAIN CONTENT */}

      <main className="dashboard-main">

        {/* TOP BAR */}

        <header className="dashboard-header">

          <div>
            <p className="header-date">SECURITY OVERVIEW</p>
            <h2>Dashboard</h2>
          </div>

          <div className="header-profile">
            <div className="notification-icon">🔔</div>
            <div className="profile-avatar">U</div>
            <div className="profile-details">
              <strong>User</strong>
              <span>Security Member</span>
            </div>
          </div>

        </header>

        {/* WELCOME */}

        <section className="welcome-banner">

          <div>
            <p>WELCOME TO CYBERSHIELD-X</p>

            <h1>Your Digital Security Starts Here.</h1>

            <span>
              Monitor your security, identify potential risks
              and stay protected online.
            </span>
          </div>

          <div className="welcome-shield">🛡️</div>

        </section>

        {/* STATISTICS */}

        <section className="dashboard-section">

          <div className="section-heading">
            <h3>Security Overview</h3>
            <span>Platform activity summary</span>
          </div>

          <div className="stats-grid">

            <div className="stat-card">
              <div className="stat-top">
                <span>Total URL Scans</span>
                <div className="stat-icon blue">🔍</div>
              </div>
              <h2>0</h2>
              <p>No scans recorded yet</p>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>Suspicious URLs</span>
                <div className="stat-icon red">⚠️</div>
              </div>
              <h2>0</h2>
              <p>No suspicious results recorded</p>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>Security Alerts</span>
                <div className="stat-icon orange">🔔</div>
              </div>
              <h2>0</h2>
              <p>No account alerts recorded</p>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>Security Activities</span>
                <div className="stat-icon green">🛡️</div>
              </div>
              <h2>0</h2>
              <p>No activities recorded yet</p>
            </div>

          </div>

        </section>

        {/* MONITORING AND ALERTS */}

        <section className="dashboard-grid">

          <div className="dashboard-panel monitoring-panel">

            <div className="panel-heading">
              <div>
                <h3>Threat Monitoring</h3>
                <p>Security activity overview</p>
              </div>

              <span className="live-status">
                DEMO
              </span>
            </div>

            <div className="monitoring-content">

              <div className="monitoring-icon">
                🛡️
              </div>

              <h3>Monitoring Dashboard Ready</h3>

              <p>
                Your security statistics will appear here
                when you start using the scanning tools.
              </p>

              <div className="monitoring-progress">
                <div></div>
              </div>

              <span className="monitoring-note">
                Waiting for actual scan records
              </span>

            </div>

          </div>

          {/* ALERTS */}

          <div className="dashboard-panel alerts-panel">

            <div className="panel-heading">
              <div>
                <h3>Security Alerts</h3>
                <p>Important security recommendations</p>
              </div>

              <span className="alert-bell">🔔</span>
            </div>

            <div className="alert-list">

              {alerts.map((alert, index) => (
                <div className="alert-item" key={index}>

                  <div className="alert-dot"></div>

                  <div className="alert-content">
                    <h4>{alert.title}</h4>
                    <p>{alert.description}</p>
                    <span>{alert.severity}</span>
                  </div>

                </div>
              ))}

            </div>

          </div>

        </section>

        {/* RECENT ACTIVITIES */}

        <section className="dashboard-panel activity-panel">

          <div className="panel-heading">
            <div>
              <h3>Recent Activities</h3>
              <p>Your recent security activities</p>
            </div>

            <span className="activity-label">ACTIVITY HISTORY</span>
          </div>

          <div className="activity-list">

            {activities.map((activity, index) => (
              <div className="activity-item" key={index}>

                <div className="activity-icon">
                  {activity.icon}
                </div>

                <div className="activity-description">
                  <h4>{activity.title}</h4>
                  <p>{activity.description}</p>
                </div>

                <span className="activity-time">
                  {activity.time}
                </span>

                <span className="activity-status">
                  {activity.status}
                </span>

              </div>
            ))}

          </div>

        </section>

        <footer className="dashboard-footer">
          © 2026 CyberShield-X | Cybersecurity Monitoring Platform
        </footer>

      </main>

    </div>
  );
}

export default Dashboard;
