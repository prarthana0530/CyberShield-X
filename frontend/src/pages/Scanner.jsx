import Shell from "../Shell";

import { useState } from "react";

function Scanner() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState(null);
  const [scanning, setScanning] = useState(false);

  const handleScan = async (e) => {
    e.preventDefault();

    setResult(null);
    setScanning(true);

    try {
      const response = await fetch(
        "http://localhost/CyberShield-X/backend/api/scan-url.php",
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ url }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to analyze URL.");
      }

      // Convert the PHP API response into the format used by the UI.
      const risk = data.risk_level.charAt(0).toUpperCase() +
        data.risk_level.slice(1);

      const findings = data.findings.map((finding) => ({
        title: "Pattern detected",
        description: finding.message,
        severity:
          finding.points >= 20
            ? "High"
            : finding.points >= 10
            ? "Medium"
            : "Low",
      }));

      setResult({
        valid: true,
        scanId: data.scan_id,
        score: data.score,
        risk,
        hostname: data.hostname,
        normalizedUrl: data.url,
        protocol: data.url.split(":")[0],
        findings,
        note: "This report uses heuristic URL analysis only. It does not prove that a website is safe or malicious.",
        analyzedAt: new Date().toISOString(),
      });
    } catch (error) {
      setResult({
        valid: false,
        message: error.message || "Server connection failed.",
      });
    } finally {
      setScanning(false);
    }
  };

  const clearScan = () => {
    setUrl("");
    setResult(null);
  };

  return (
    <Shell>

      <main className="scanner-main">
        <header className="scanner-header">
          <div>
            <p>CYBERSECURITY TOOLS</p>
            <h1>Advanced URL Scanner</h1>
          </div>
          <span className="scanner-status">SERVER ANALYSIS</span>
        </header>

        <section className="scanner-intro">
          <div>
            <span className="scanner-eyebrow">THREAT DETECTION ENGINE</span>
            <h2>Analyze suspicious URLs</h2>
            <p>
              Inspect website addresses for suspicious patterns,
              domain anomalies and potential phishing indicators.
            </p>
          </div>
        </section>

        <section className="scanner-form-card">
          <h3>Enter website URL</h3>
          <p>Paste the complete web address you want to analyze.</p>

          <form onSubmit={handleScan}>
            <div className="scanner-input-row">
              <span>URL</span>
              <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://example.com"
                maxLength={2048}
                required
                disabled={scanning}
              />
            </div>

            <div className="scanner-actions">
              <button
                type="submit"
                className="scan-button"
                disabled={scanning}
              >
                {scanning ? "Analyzing..." : "Analyze URL"}
              </button>

              <button
                type="button"
                className="clear-button"
                onClick={clearScan}
                disabled={scanning}
              >
                Clear
              </button>
            </div>
          </form>

          <p className="scanner-privacy">
            <span>Secure</span> URL patterns are analyzed by your PHP backend.
            The submitted website is not visited.
          </p>
        </section>

        {result && (
          <section className="scan-results">
            {!result.valid ? (
              <div className="result-error">
                <h3>Unable to analyze URL</h3>
                <p>{result.message}</p>
              </div>
            ) : (
              <>
                <div className="result-heading">
                  <div>
                    <span className="scanner-eyebrow">SCAN REPORT</span>
                    <h2>Analysis Results</h2>
                    <p>Scan ID: {result.scanId}</p>
                  </div>

                  <span className={`risk-badge ${result.risk.toLowerCase()}`}>
                    {result.risk} Risk
                  </span>
                </div>

                <div className="result-summary">
                  <div className="score-circle">
                    <strong>{result.score}</strong>
                    <span>/ 100</span>
                  </div>

                  <div className="result-domain">
                    <h3>{result.hostname}</h3>
                    <p>{result.normalizedUrl}</p>
                    <span>
                      Protocol: {result.protocol.toUpperCase()}
                    </span>
                  </div>
                </div>

                <h3 className="findings-title">
                  Detection findings ({result.findings.length})
                </h3>

                <div className="findings-list">
                  {result.findings.map((finding, index) => (
                    <article className="finding-card" key={index}>
                      <div className="finding-indicator">
                        {finding.severity === "High"
                          ? "High"
                          : finding.severity === "Medium"
                          ? "Med"
                          : "Info"}
                      </div>

                      <div className="finding-text">
                        <h4>{finding.title}</h4>
                        <p>{finding.description}</p>
                      </div>

                      <span className={`severity ${finding.severity.toLowerCase()}`}>
                        {finding.severity}
                      </span>
                    </article>
                  ))}
                </div>

                <div className="scanner-disclaimer">
                  <strong>Important:</strong> {result.note}
                  {" "}Risk scores are heuristic indicators, not probabilities
                  or definitive verdicts. A low score does not establish safety.
                </div>

                <p className="scan-timestamp">
                  Analyzed: {new Date(result.analyzedAt).toLocaleString()}
                </p>
              </>
            )}
          </section>
        )}
      </main>
    </Shell>
  );
}

export default Scanner;