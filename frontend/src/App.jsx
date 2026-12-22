
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Scanner from "./pages/Scanner";
import Threats from "./pages/Threats";
import Alerts from "./pages/Alerts";
import Reports from "./pages/Reports";
import {
  ThreatIntelligence,
  NetworkMonitor,
  EmailAnalyzer,
  SecurityAssistant,
  AuditLog,
} from "./pages/SecurityModules";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/scanner" element={<Scanner />} />
        <Route path="/threats" element={<Threats />} />
        <Route path="/alerts" element={<Alerts />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/threat-intelligence" element={<ThreatIntelligence />} />
        <Route path="/network" element={<NetworkMonitor />} />
        <Route path="/email-analyzer" element={<EmailAnalyzer />} />
        <Route path="/assistant" element={<SecurityAssistant />} />
        <Route path="/audit" element={<AuditLog />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
