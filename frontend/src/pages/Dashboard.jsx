function Dashboard({ applications, onReview, onNewApplication }) {
  const total = applications.length;

  const pending = applications.filter(
    (app) => app.status === "Under Review"
  ).length;

  const actionRequired = applications.filter(
    (app) => app.status === "Action Required"
  ).length;

  const approved = applications.filter(
    (app) => app.status === "Approved"
  ).length;

  return (
    <div className="dashboard-page">
      <div className="page-heading">
        <div>
          <h1>Dashboard</h1>
          <p>Monitor customer applications and verification progress.</p>
        </div>

        <button className="btn btn-primary" onClick={onNewApplication}>
          + New Application
        </button>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <p>Total Applications</p>
          <h2>{total}</h2>
          <span>All submitted applications</span>
        </div>

        <div className="stat-card">
          <p>Pending Review</p>
          <h2>{pending}</h2>
          <span>Awaiting employee review</span>
        </div>

        <div className="stat-card">
          <p>Action Required</p>
          <h2>{actionRequired}</h2>
          <span>Need customer clarification</span>
        </div>

        <div className="stat-card">
          <p>Approved</p>
          <h2>{approved}</h2>
          <span>Successfully reviewed</span>
        </div>
      </div>

      <div className="applications-card">
        <div className="table-heading">
          <div>
            <h2>Recent Applications</h2>
            <p>Review submitted customer applications.</p>
          </div>
        </div>

        {applications.length === 0 ? (
          <div className="empty-state">
            <h3>No applications yet</h3>
            <p>Create an application to see it here.</p>
            <button className="btn btn-primary" onClick={onNewApplication}>
              Create Application
            </button>
          </div>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Application ID</th>
                  <th>Customer</th>
                  <th>Email</th>
                  <th>Submitted</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {applications.map((app) => (
                  <tr key={app.id}>
                    <td className="application-id">{app.id}</td>
                    <td>{app.fullName}</td>
                    <td>{app.email}</td>
                    <td>{app.submittedAt}</td>
                    <td>
                      <span
                        className={`status-badge ${app.status
                          .toLowerCase()
                          .replaceAll(" ", "-")}`}
                      >
                        {app.status}
                      </span>
                    </td>
                    <td>
                      <button
                        className="review-button"
                        onClick={() => onReview(app.id)}
                      >
                        Review
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;