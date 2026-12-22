import { NavLink, Link } from "react-router-dom";

const links = [
  ["/dashboard", "Dashboard", "M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z"],
  ["/scanner", "URL scanner", "M11 4a7 7 0 100 14 7 7 0 000-14zM16 16l5 5"],
  ["/threats", "Threat library", "M12 3l10 18H2zM12 10v5M12 18v.5"],
  ["/alerts", "Alerts", "M6 17V10a6 6 0 0112 0v7l2 2H4zM10 22h4"],
  ["/reports", "Reports", "M5 21V11M12 21V4M19 21v-7"],
  ["/threat-intelligence", "Threat intelligence", "M12 3l9 16H3zM12 8v5M12 16v1"],
  ["/network", "Network monitor", "M4 12h16M12 4v16M6 6h12v12H6z"],
  ["/email-analyzer", "Email analyzer", "M3 5h18v14H3zM3 6l9 7 9-7"],
  ["/assistant", "Security assistant", "M5 5h14v11H9l-4 4v-4H5zM8 10h8"],
  ["/audit", "Audit log", "M5 3h14v18H5zM8 8h8M8 12h8M8 16h5"],
];

export default function Shell({ children }) {
  return (
    <div className="shell">
      <aside className="side">
        <div className="logo">CyberShield<span>-X</span></div>
        <nav>
          {links.map(([to, label, d]) => (
            <NavLink key={to} to={to}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>
              {label}
            </NavLink>
          ))}
        </nav>
        <Link className="out" to="/">Log out</Link>
      </aside>
      {children}
    </div>
  );
}