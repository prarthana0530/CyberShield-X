export default function SecurityStatusPanel() {
  const modules = [
    {
      name: "URL & phishing analysis",
      detail: "Suspicious-link and domain checks",
      label: "Active",
      dot: "status-dot-cyan",
    },
    {
      name: "Threat awareness",
      detail: "Malware, ransomware and social engineering",
      label: "8 topics",
      dot: "status-dot-violet",
    },
    {
      name: "Password security",
      detail: "Strong password and account hygiene",
      label: "Guidance",
      dot: "status-dot-amber",
    },
    {
      name: "Privacy protection",
      detail: "Data-sharing and permission awareness",
      label: "Guidance",
      dot: "status-dot-green",
    },
    {
      name: "Vulnerability awareness",
      detail: "Update and exposure prevention",
      label: "Checklist",
      dot: "status-dot-red",
    },
    {
      name: "Incident response",
      detail: "Containment and recovery fundamentals",
      label: "Playbook",
      dot: "status-dot-blue",
    },
  ];

  return (
    <aside className="security-status-panel security-module-panel" aria-label="Cybersecurity modules">
      <div className="security-status-heading">
        <div>
          <span>Cybersecurity workspace</span>
          <strong>Essential protection modules</strong>
        </div>
        <span className="security-status-live">Ready</span>
      </div>

      <div className="security-status-list">
        {modules.map((module) => (
          <div className="security-status-row" key={module.name}>
            <span className={`status-dot ${module.dot}`} aria-hidden="true" />
            <div>
              <strong>{module.name}</strong>
              <span>{module.detail}</span>
            </div>
            <b>{module.label}</b>
          </div>
        ))}
      </div>
    </aside>
  );
}
