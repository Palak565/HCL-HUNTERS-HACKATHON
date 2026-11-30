import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getApplications, getDocuments, createApplication, errorMessage } from "../api.js";
import StatusBadge from "../components/StatusBadge.jsx";

export default function Applications() {
  const [apps, setApps] = useState([]);
  const [docs, setDocs] = useState([]);
  const [selected, setSelected] = useState([]);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const load = () =>
    Promise.all([getApplications(), getDocuments()])
      .then(([a, d]) => { setApps(a.data); setDocs(d.data); })
      .catch((err) => setError(errorMessage(err)));

  useEffect(() => { load(); }, []);

  const toggle = (id) =>
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await createApplication(selected);
      setSelected([]);
      await load();
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <h1>Applications</h1>

      <h2>Submit a new application</h2>
      {docs.length === 0 ? (
        <p className="muted">Upload documents first, then submit them here.</p>
      ) : (
        <form onSubmit={onSubmit}>
          {docs.map((d) => (
            <label key={d._id} className="check">
              <input type="checkbox" checked={selected.includes(d._id)} onChange={() => toggle(d._id)} />
              {d.documentType} — {d.fileName} <StatusBadge status={d.validationStatus} />
            </label>
          ))}
          <button disabled={selected.length === 0 || submitting}>
            {submitting ? "Submitting…" : "Submit application"}
          </button>
        </form>
      )}
      {error && <p className="error">{error}</p>}

      <h2>Your applications</h2>
      {apps.length === 0 ? (
        <p className="muted">No applications submitted yet.</p>
      ) : (
        <table>
          <thead>
            <tr><th>Submitted</th><th>Documents</th><th>Status</th><th></th></tr>
          </thead>
          <tbody>
            {apps.map((a) => (
              <tr key={a._id}>
                <td>{new Date(a.createdAt).toLocaleDateString()}</td>
                <td>{a.documents?.length ?? 0}</td>
                <td><StatusBadge status={a.status} /></td>
                <td><Link to={`/applications/${a._id}`}>Open</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}