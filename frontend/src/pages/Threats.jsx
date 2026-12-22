import Shell from "../Shell";

import { useState } from "react";

const threats = [
  {
    id: 1,
    name: "Phishing",
    category: "Social Engineering",
    severity: "High",
    icon: "PH",
    description:
      "Phishing is a cyber threat where attackers impersonate trusted organizations to trick people into sharing sensitive information.",
    signs: [
      "Unexpected emails or messages",
      "Suspicious links and attachments",
      "Messages creating urgency",
      "Requests for passwords or OTPs",
    ],
    prevention: [
      "Verify the sender before responding.",
      "Avoid clicking suspicious links.",
      "Never share passwords or OTPs.",
      "Enable multi-factor authentication.",
    ],
  },
  {
    id: 2,
    name: "Malware",
    category: "Malicious Software",
    severity: "Critical",
    icon: "MW",
    description:
      "Malware is software designed to disrupt systems, damage files, or access information without authorization.",
    signs: [
      "Unexpected device behavior",
      "Unknown applications",
      "Unusual security warnings",
      "Unexpected system slowdowns",
    ],
    prevention: [
      "Use trusted security software.",
      "Keep your operating system updated.",
      "Download applications from trusted sources.",
      "Avoid unknown attachments.",
    ],
  },
  {
    id: 3,
    name: "Ransomware",
    category: "Malicious Software",
    severity: "Critical",
    icon: "RW",
    description:
      "Ransomware is a type of malware that can make files inaccessible and demand payment for their recovery.",
    signs: [
      "Files become inaccessible",
      "Unexpected file changes",
      "Unusual ransom messages",
      "Security software warnings",
    ],
    prevention: [
      "Maintain regular offline backups.",
      "Keep software updated.",
      "Avoid suspicious attachments.",
      "Use reputable endpoint protection.",
    ],
  },
  {
    id: 4,
    name: "Spyware",
    category: "Malicious Software",
    severity: "High",
    icon: "SP",
    description:
      "Spyware is software that secretly collects information about a device or its user.",
    signs: [
      "Unknown applications",
      "Unexpected privacy alerts",
      "Unusual device activity",
      "Unfamiliar browser changes",
    ],
    prevention: [
      "Review installed applications.",
      "Use trusted security software.",
      "Install updates regularly.",
      "Review application permissions.",
    ],
  },
  {
    id: 5,
    name: "Social Engineering",
    category: "Social Engineering",
    severity: "High",
    icon: "SE",
    description:
      "Social engineering uses manipulation and deception to persuade people to reveal information or perform unsafe actions.",
    signs: [
      "Unexpected requests for confidential information",
      "Pressure to act immediately",
      "Impersonation of trusted people",
      "Unusual payment requests",
    ],
    prevention: [
      "Verify unusual requests independently.",
      "Do not share confidential information.",
      "Take time before acting.",
      "Follow organizational security policies.",
    ],
  },
  {
    id: 6,
    name: "DDoS",
    category: "Network Threats",
    severity: "Medium",
    icon: "DD",
    description:
      "A Distributed Denial of Service attack attempts to overwhelm an online service with excessive traffic, making it difficult for legitimate users to access.",
    signs: [
      "Unusual traffic increases",
      "Slow website responses",
      "Unexpected service interruptions",
      "Network monitoring alerts",
    ],
    prevention: [
      "Use reputable DDoS protection services.",
      "Monitor network traffic.",
      "Maintain an incident response plan.",
      "Coordinate with your hosting provider.",
    ],
  },
  {
    id: 7,
    name: "Password Attacks",
    category: "Account Security",
    severity: "High",
    icon: "PW",
    description:
      "Password attacks involve attempts to gain unauthorized access to accounts by exploiting weak, reused, or compromised passwords.",
    signs: [
      "Unexpected login notifications",
      "Unknown account sessions",
      "Password reset messages you did not request",
      "Account security warnings",
    ],
    prevention: [
      "Use unique passwords for each account.",
      "Enable multi-factor authentication.",
      "Use a trusted password manager.",
      "Review account login activity.",
    ],
  },
  {
    id: 8,
    name: "Spoofing",
    category: "Network Threats",
    severity: "Medium",
    icon: "SF",
    description:
      "Spoofing occurs when someone disguises a communication or digital identity to appear as a trusted source.",
    signs: [
      "Unexpected sender addresses",
      "Inconsistent website domains",
      "Unusual caller identity",
      "Unexpected requests from familiar contacts",
    ],
    prevention: [
      "Verify identities through another channel.",
      "Check website addresses carefully.",
      "Use email authentication protections.",
      "Avoid trusting display names alone.",
    ],
  },
];

function Threats() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedThreat, setSelectedThreat] = useState(null);

  const categories = [
    "All",
    "Social Engineering",
    "Malicious Software",
    "Network Threats",
    "Account Security",
  ];

  const filteredThreats = threats.filter((threat) => {
    const matchesSearch =
      threat.name.toLowerCase().includes(search.toLowerCase()) ||
      threat.description.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || threat.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <Shell>

      <main className="threat-main">
        <header className="threat-header">
          <div>
            <p>CYBERSECURITY KNOWLEDGE CENTER</p>
            <h1>Threat Information</h1>
          </div>
          <span>Stay Informed, Stay Protected</span>
        </header>

        <section className="threat-banner">
          <div>
            <span>THREAT INTELLIGENCE CENTER</span>
            <h2>Understand Cyber Threats</h2>
            <p>
              Learn about common cyber threats, recognize warning signs,
              and discover ways to protect your digital information.
            </p>
          </div>
        </section>

        <section className="threat-overview">
          <div>
            <strong>{threats.length}</strong>
            <span>Threat Topics</span>
          </div>
          <div>
            <strong>{categories.length - 1}</strong>
            <span>Categories</span>
          </div>
          <div>
            <strong>{threats.filter(t => t.severity === "Critical").length}</strong>
            <span>Critical Severity Topics</span>
          </div>
        </section>

        <section className="threat-filter-section">
          <div>
            <h2>Explore Threats</h2>
            <p>Search and filter cybersecurity threats.</p>
          </div>

          <input
            type="text"
            placeholder="Search threats..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </section>

        <section className="threat-grid">
          {filteredThreats.length > 0 ? (
            filteredThreats.map((threat) => (
              <article className="threat-card" key={threat.id}>
                <div className="threat-card-top">
                  <span className="threat-icon">{threat.icon}</span>
                  <span className={`threat-severity ${threat.severity.toLowerCase()}`}>
                    {threat.severity}
                  </span>
                </div>

                <span className="threat-category">{threat.category}</span>
                <h3>{threat.name}</h3>
                <p>{threat.description}</p>

                <button onClick={() => setSelectedThreat(threat)}>
                  View Details →
                </button>
              </article>
            ))
          ) : (
            <div className="threat-empty">
              <h3>No threats found</h3>
              <p>Try another search term or category.</p>
            </div>
          )}
        </section>

        {selectedThreat && (
          <div
            className="threat-modal-overlay"
            onClick={() => setSelectedThreat(null)}
          >
            <div
              className="threat-modal"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="threat-modal-close"
                onClick={() => setSelectedThreat(null)}
              >
                ×
              </button>

              <span className="threat-icon">{selectedThreat.icon}</span>
              <h2>{selectedThreat.name}</h2>
              <p>{selectedThreat.description}</p>

              <h3>Common Warning Signs</h3>
              <ul>
                {selectedThreat.signs.map((sign, index) => (
                  <li key={index}>{sign}</li>
                ))}
              </ul>

              <h3>Prevention Tips</h3>
              <ul>
                {selectedThreat.prevention.map((tip, index) => (
                  <li key={index}>{tip}</li>
                ))}
              </ul>

              <button
                className="threat-modal-done"
                onClick={() => setSelectedThreat(null)}
              >
                Close Details
              </button>
            </div>
          </div>
        )}
      </main>
    </Shell>
  );
}

export default Threats;