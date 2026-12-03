import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { BriefcaseBusiness, MapPin, CalendarDays, Trash2 } from "lucide-react";
import { apiRequest } from "../api.js";

export default function Applications() {
  const [applications, setApplications] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  function loadApplications() {
    apiRequest("/applications")
      .then(setApplications)
      .catch((err) => setMessage(err.message))
      .finally(() => setLoading(false));
  }

  useEffect(() => { loadApplications(); }, []);

  async function withdraw(id) {
    if (!window.confirm("Do you want to withdraw this application?")) return;
    try {
      const data = await apiRequest(`/applications/${id}`, { method: "DELETE" });
      setApplications((current) => current.filter((item) => item._id !== id));
      setMessage(data.message);
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <div>
      <div className="page-heading"><div><span className="overline">YOUR JOB SEARCH</span><h1>My applications</h1><p className="muted">Keep track of the opportunities you have applied for.</p></div><div className="heading-count"><strong>{applications.length}</strong><span>applications</span></div></div>
      {message && <div className="notice">{message}</div>}
      {loading ? <div className="surface loading-box">Loading applications...</div> : applications.length === 0 ? <div className="surface empty-box"><BriefcaseBusiness size={30} /><h3>No applications yet</h3><p>When you apply for a job, it will appear here.</p><Link className="btn-primary inline-button" to="/jobs">Explore jobs</Link></div> : <div className="application-list">
        {applications.map((item) => <article className="surface application-card" key={item._id}>
          <div className="company-mark large">{item.jobId?.company?.charAt(0) || "J"}</div>
          <div className="application-info"><h3>{item.jobId?.title || "Job listing"}</h3><p>{item.jobId?.company || "Company"}</p><div className="job-meta"><span><MapPin size={14} />{item.jobId?.location || "Location not available"}</span><span><CalendarDays size={14} />Applied {new Date(item.appliedAt).toLocaleDateString()}</span></div></div>
          <span className="status-pill">{item.status}</span>
          <button className="icon-danger" title="Withdraw application" onClick={() => withdraw(item._id)}><Trash2 size={17} /></button>
        </article>)}
      </div>}
    </div>
  );
}
