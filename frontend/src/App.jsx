import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar.jsx";
import Topbar from "./components/Topbar.jsx";
import Login from "./components/Login.jsx";
import Signup from "./components/Signup.jsx";
import Dashboard from "./components/Dashboard.jsx";
import JobSearch from "./components/JobSearch.jsx";
import JobDetails from "./components/JobDetails.jsx";
import MyProfile from "./components/MyProfile.jsx";
import Applications from "./components/Applications.jsx";
import SkillGap from "./components/SkillGap.jsx";
import InterviewHub from "./components/InterviewHub.jsx";
import { apiRequest } from "./api.js";

function ProtectedLayout({ children, user, setUser }) {
  const navigate = useNavigate();
  function logout() { localStorage.removeItem("jobportalToken"); localStorage.removeItem("jobportalUser"); setUser(null); navigate("/login"); }
  return <div className="app-shell"><Sidebar onLogout={logout}/><div className="main-area"><Topbar user={user}/><main className="page-content">{children}</main></div></div>;
}
function readSavedUser() { try { const saved = localStorage.getItem("jobportalUser"); return saved ? JSON.parse(saved) : null; } catch { localStorage.removeItem("jobportalUser"); localStorage.removeItem("jobportalToken"); return null; } }
export default function App() {
  const [user, setUser] = useState(readSavedUser);
  const [checking, setChecking] = useState(Boolean(localStorage.getItem("jobportalToken")));
  useEffect(() => { if (!localStorage.getItem("jobportalToken")) { setChecking(false); return; } apiRequest("/auth/me").then(data => { setUser(data); localStorage.setItem("jobportalUser", JSON.stringify(data)); }).catch(() => { localStorage.removeItem("jobportalToken"); localStorage.removeItem("jobportalUser"); setUser(null); }).finally(() => setChecking(false)); }, []);
  if (checking) return <div className="screen-loading">Preparing your workspace...</div>;
  const page = (element) => user ? <ProtectedLayout user={user} setUser={setUser}>{element}</ProtectedLayout> : <Navigate to="/login" replace/>;
  return <Routes>
    <Route path="/login" element={user ? <Navigate to="/dashboard" replace/> : <Login setUser={setUser}/>}/>
    <Route path="/signup" element={user ? <Navigate to="/dashboard" replace/> : <Signup/>}/>
    <Route path="/" element={<Navigate to={user ? "/dashboard" : "/login"} replace/>}/>
    <Route path="/dashboard" element={page(<Dashboard/>)}/><Route path="/jobs" element={page(<JobSearch/>)}/><Route path="/jobs/:id" element={page(<JobDetails/>)}/>
    <Route path="/profile" element={page(<MyProfile/>)}/><Route path="/applications" element={page(<Applications/>)}/><Route path="/skill-gap" element={page(<SkillGap/>)}/><Route path="/preparation" element={page(<InterviewHub/>)}/>
    <Route path="*" element={<Navigate to="/" replace/>}/>
  </Routes>;
}
