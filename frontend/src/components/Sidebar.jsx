import { NavLink } from "react-router-dom";
import { LayoutDashboard, Search, UserRound, ClipboardList, LogOut, BriefcaseBusiness, Sparkles, Target, GraduationCap } from "lucide-react";

export default function Sidebar({ onLogout }) {
  const links = [
    ["/dashboard", "Dashboard", LayoutDashboard],
    ["/jobs", "Find jobs", Search],
    ["/profile", "My profile", UserRound],
    ["/applications", "My applications", ClipboardList],
    ["/skill-gap", "Skill gap analyzer", Target],
    ["/preparation", "Interview hub", GraduationCap]
  ];
  return <aside className="sidebar">
    <div className="brand"><div className="brand-icon"><BriefcaseBusiness size={22} /></div><div><strong>CareerConnect</strong><span>CAREER WORKSPACE</span></div></div>
    <div className="side-label">YOUR WORKSPACE</div>
    <nav className="side-nav">{links.map(([path, label, Icon]) => <NavLink key={path} to={path} className={({isActive}) => isActive ? "side-link active" : "side-link"}><Icon size={18}/><span>{label}</span></NavLink>)}</nav>
    <div className="sidebar-promo"><div className="promo-icon"><Sparkles size={17}/></div><strong>Build your next chapter.</strong><p>Find opportunities, grow your skills and prepare with confidence.</p></div>
    <button className="logout-link" onClick={onLogout}><LogOut size={17}/> Log out</button><div className="sidebar-footer"><span className="online-dot"/> Workspace active</div>
  </aside>;
}
