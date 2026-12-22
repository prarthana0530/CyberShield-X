import Shell from "../Shell";

import { useEffect, useMemo, useState } from "react";

const API_URL =
  "http://localhost/CyberShield-X/backend/api/scan-history.php";

function Reports() {
  const [scans, setScans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [selectedScan, setSelectedScan] = useState(null);

  useEffect(() => {
    const loadReports = async () => {
      try {
        const response = await fetch(API_URL, {
          method: "GET",
          credentials: "include",
        });

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Unable to load reports.");
        }

        setScans(data.scans || []);
      } catch (err) {
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    loadReports();
  }, []);

  const stats = useMemo(() => ({
    total: scans.length,
    high: scans.filter(s => s.risk_level === "high").length,
    medium: scans.filter(s => s.risk_level === "medium").length,
    low: scans.filter(s => s.risk_level === "low").length,
    unknown: scans.filter(s => s.risk_level === "unknown").length,
  }), [scans]);

  const filteredScans = scans.filter(scan => {
    const matchesSearch = scan.scanned_url
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "all" || scan.risk_level === filter;

    return matchesSearch && matchesFilter;
  });

  const exportCSV = () => {
    const headers = [
      "Scan ID",
      "URL",
      "Scan Result",
      "Risk Level",
      "Scanned At"
    ];

    const rows = filteredScans.map(scan => [
      scan.scan_id,
      scan.scanned_url,
      scan.scan_result,
      scan.risk_level,
      scan.scanned_at
    ]);

    const csv = [headers, ...rows]
      .map(row =>
        row.map(value =>
          `"${String(value ?? "").replace(/"/g, '""')}"`
        ).join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "CyberShield-X-Security-Report.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const riskPercentage = (value) =>
    stats.total ? (value / stats.total) * 100 : 0;

  if (loading) {
    return <Shell><div className="reports-page">Loading security reports...</div></Shell>;
  }

  return (
    <Shell>
    <div className="reports-page">
      <div className="reports-header">
        <div>
          <h1>Security Reports</h1>
          <p>Monitor your URL scanning activity and security risks.</p>
        </div>

        <button className="export-btn" onClick={exportCSV}>
          Export CSV
        </button>
      </div>

      {error && <div className="reports-error">{error}</div>}

      <div className="report-stats">
        <div className="report-card">
          <span>Total Scans</span>
          <h2>{stats.total}</h2>
        </div>

        <div className="report-card high-card">
          <span>High Risk</span>
          <h2>{stats.high}</h2>
        </div>

        <div className="report-card medium-card">
          <span>Medium Risk</span>
          <h2>{stats.medium}</h2>
        </div>

        <div className="report-card low-card">
          <span>Low Risk</span>
          <h2>{stats.low}</h2>
        </div>

        <div className="report-card">
          <span>Unknown Risk</span>
          <h2>{stats.unknown}</h2>
        </div>
      </div>

      <section className="risk-section">
        <h2>Risk Distribution</h2>

        {[
          { label: "High Risk", value: stats.high, color: "#ef4444" },
          { label: "Medium Risk", value: stats.medium, color: "#f59e0b" },
          { label: "Low Risk", value: stats.low, color: "#22c55e" },
          { label: "Unknown", value: stats.unknown, color: "#94a3b8" },
        ].map(item => (
          <div className="risk-row" key={item.label}>
            <div className="risk-label">
              <span>{item.label}</span>
              <strong>{item.value}</strong>
            </div>

            <div className="risk-track">
              <div
                className="risk-fill"
                style={{
                  width: `${riskPercentage(item.value)}%`,
                  background: item.color
                }}
              />
            </div>
          </div>
        ))}
      </section>

      <section className="history-section">
        <div className="history-header">
          <div>
            <h2>Scan History</h2>
            <p>Previously scanned URLs</p>
          </div>

          <div className="report-controls">
            <input
              type="text"
              placeholder="Search URL..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />

            <select
              value={filter}
              onChange={e => setFilter(e.target.value)}
            >
              <option value="all">All Risks</option>
              <option value="high">High Risk</option>
              <option value="medium">Medium Risk</option>
              <option value="low">Low Risk</option>
              <option value="unknown">Unknown</option>
            </select>
          </div>
        </div>

        <div className="report-table-wrapper">
          <table className="report-table">
            <thead>
              <tr>
                <th>URL</th>
                <th>Result</th>
                <th>Risk Level</th>
                <th>Scanned At</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredScans.map(scan => (
                <tr key={scan.scan_id}>
                  <td className="url-cell">{scan.scanned_url}</td>
                  <td>{scan.scan_result.replace("_", " ")}</td>
                  <td>
                    <span className={`risk-badge ${scan.risk_level}`}>
                      {scan.risk_level}
                    </span>
                  </td>
                  <td>{new Date(scan.scanned_at).toLocaleString()}</td>
                  <td>
                    <button
                      className="view-btn"
                      onClick={() => setSelectedScan(scan)}
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}

              {filteredScans.length === 0 && (
                <tr>
                  <td colSpan="5" className="empty-row">
                    No scan records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {selectedScan && (
        <div
          className="report-modal-overlay"
          onClick={() => setSelectedScan(null)}
        >
          <div
            className="report-modal"
            onClick={e => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setSelectedScan(null)}
            >
              ×
            </button>

            <h2>Scan Details</h2>

            <p><strong>URL:</strong> {selectedScan.scanned_url}</p>
            <p><strong>Result:</strong> {selectedScan.scan_result}</p>
            <p><strong>Risk:</strong> {selectedScan.risk_level}</p>
            <p><strong>Date:</strong> {new Date(selectedScan.scanned_at).toLocaleString()}</p>

            <h3>Analysis Details</h3>
            <pre>
              {(() => {
                try {
                  return JSON.stringify(
                    JSON.parse(selectedScan.scan_details || "{}"),
                    null,
                    2
                  );
                } catch {
                  return selectedScan.scan_details || "No additional details.";
                }
              })()}
            </pre>
          </div>
        </div>
      )}
    </div>
    </Shell>
  );
}

export default Reports;