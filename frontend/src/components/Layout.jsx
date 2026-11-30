import { NavLink } from "react-router-dom";
import { useAuth } from "../AuthContext.jsx";

export default function Layout({ children }) {
  const { user, logout } = useAuth();

  return (
    <>
      <header className="nav">
        <nav>
          <NavLink to="/documents">Documents</NavLink>
          <NavLink to="/applications">Applications</NavLink>
        </nav>
        <div className="nav-right">
          <span>{user?.name}</span>
          <button className="link" onClick={logout}>Log out</button>
        </div>
      </header>
      <main className="container">{children}</main>
    </>
  );
}