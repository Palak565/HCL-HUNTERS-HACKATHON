function Navbar({ activePage, setActivePage }) {
  return (
    <nav className="navbar">
      <div className="nav-brand">
        <div className="brand-icon">O</div>
        <span>OnboardIQ</span>
      </div>

      <div className="nav-links">
        <button
          className={activePage === "dashboard" ? "nav-link active" : "nav-link"}
          onClick={() => setActivePage("dashboard")}
        >
          Dashboard
        </button>

        <button
          className={activePage === "new-application" ? "nav-link active" : "nav-link"}
          onClick={() => setActivePage("new-application")}
        >
          New Application
        </button>
      </div>

      <div className="nav-user">
        <div className="user-avatar">E</div>
        <div>
          <p className="user-name">Employee</p>
          <p className="user-role">Admin Portal</p>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;