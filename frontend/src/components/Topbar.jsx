import { Bell, Search } from "lucide-react";

export default function Topbar({ user }) {
  return (
    <header className="topbar">
      <div className="breadcrumb">CAREERCONNECT <span>/</span> WORKSPACE</div>
      <div className="topbar-right">
        <div className="top-search"><Search size={17} /><span>Find your next opportunity</span></div>
        <button className="icon-only" aria-label="Notifications"><Bell size={19} /></button>
        <div className="user-chip"><div className="user-avatar-small">{user?.name?.charAt(0)?.toUpperCase() || "U"}</div><span>{user?.name || "Candidate"}</span></div>
      </div>
    </header>
  );
}
