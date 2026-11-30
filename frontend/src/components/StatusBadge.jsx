const COLORS = {
  // Document.validationStatus
  Pending: "gray",
  Valid: "green",
  Invalid: "red",
  "Needs Review": "orange",
  // Application.status
  Submitted: "blue",
  "Under Review": "gray",
  Approved: "green",
  Rejected: "red",
  "Action Required": "orange",
};

export default function StatusBadge({ status }) {
  return <span className={`badge ${COLORS[status] || "gray"}`}>{status}</span>;
}