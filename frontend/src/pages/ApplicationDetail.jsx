import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getApplication, errorMessage } from "../api.js";
import StatusBadge from "../components/StatusBadge.jsx";

export default function ApplicationDetail() {
  const { id } = useParams();
  const [app, setApp] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getApplication(id)
      .then((res) => setApp(res.data))
      .catch((err) => setError(errorMessage(err)));
  }, [id]);

  if (error) return <p className="error">{error}</p>;
  if (!app) return <p className="muted">Loading…</p>;

  return (
    <>
      <p><Link to="/applications">Back to applications</Link></p>
      <h1>Application</h1>
      <p>
        <StatusBadge status={app.status} />{" "}
        <span className="muted">Submitted {new Date(app.createdAt).toLocaleDateString()}</span>
      </p>

      {app.status === "Action Required" && app.remarks && (
        <div className="notice"><strong>Action required:</strong> {app.remarks}</div>
      )}
      {app.status !== "Action Required" && app.remarks && (
        <p><strong>Remarks:</strong> {app.remarks}</p>
      )}

      <h2>Documents</h2>
      <table>
        <thead>
          <tr><th>Type</th><th>File</th><th>Status</th><th></th></tr>
        </thead>
        <tbody>
          {app.documents.map((d) => (
            <tr key={d._id}>
              <td>{d.documentType}</td>
              <td>{d.fileName}</td>
              <td><StatusBadge status={d.validationStatus} /></td>
              <td><a href={d.fileUrl} target="_blank" rel="noreferrer">View</a></td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}