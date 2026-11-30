import { Fragment, useEffect, useState } from "react";
import { getDocuments, uploadDocument, errorMessage } from "../api.js";
import StatusBadge from "../components/StatusBadge.jsx";

// Edit this list to match the documents your onboarding requires
const DOCUMENT_TYPES = [
  "Government ID",
  "Proof of Address",
  "PAN Card",
  "Bank Statement",
  "Other",
];

export default function Documents() {
  const [docs, setDocs] = useState([]);
  const [open, setOpen] = useState(null); // id of expanded row
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);

  const load = () =>
    getDocuments()
      .then((res) => setDocs(res.data))
      .catch((err) => setError(errorMessage(err)));

  useEffect(() => { load(); }, []);

  // Poll while any document is still being processed
  useEffect(() => {
    if (!docs.some((d) => d.validationStatus === "Pending")) return;
    const timer = setInterval(load, 3000);
    return () => clearInterval(timer);
  }, [docs]);

  const onUpload = async (e) => {
    e.preventDefault();
    const form = e.target;
    setError("");
    setUploading(true);
    try {
      await uploadDocument(new FormData(form)); // fields: documentType, file
      form.reset();
      await load();
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setUploading(false);
    }
  };

  return (
    <>
      <h1>Documents</h1>

      <form className="row" onSubmit={onUpload}>
        <select name="documentType" required defaultValue="">
          <option value="" disabled>Document type</option>
          {DOCUMENT_TYPES.map((t) => <option key={t}>{t}</option>)}
        </select>
        <input name="file" type="file" accept=".pdf,.jpg,.jpeg,.png" required />
        <button disabled={uploading}>{uploading ? "Uploading…" : "Upload"}</button>
      </form>
      {error && <p className="error">{error}</p>}

      {docs.length === 0 ? (
        <p className="muted">No documents yet. Upload your first document above.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Type</th>
              <th>File</th>
              <th>Status</th>
              <th>Uploaded</th>
            </tr>
          </thead>
          <tbody>
            {docs.map((d) => (
              <Fragment key={d._id}>
                <tr className="clickable" onClick={() => setOpen(open === d._id ? null : d._id)}>
                  <td>{d.documentType}</td>
                  <td>{d.fileName}</td>
                  <td><StatusBadge status={d.validationStatus} /></td>
                  <td>{new Date(d.createdAt).toLocaleDateString()}</td>
                </tr>
                {open === d._id && (
                  <tr className="detail">
                    <td colSpan={4}>
                      {d.aiFeedback && <p><strong>Feedback:</strong> {d.aiFeedback}</p>}
                      {Object.keys(d.extractedData || {}).length > 0 ? (
                        <dl>
                          {Object.entries(d.extractedData).map(([k, v]) => (
                            <div key={k}>
                              <dt>{k}</dt>
                              <dd>{typeof v === "object" ? JSON.stringify(v) : String(v)}</dd>
                            </div>
                          ))}
                        </dl>
                      ) : (
                        <p className="muted">No data extracted yet.</p>
                      )}
                      <a href={d.fileUrl} target="_blank" rel="noreferrer">View file</a>
                    </td>
                  </tr>
                )}
              </Fragment>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}