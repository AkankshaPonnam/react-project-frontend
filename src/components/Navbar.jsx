import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Navbar() {

  const user = JSON.parse(localStorage.getItem("user"));

  const shortlisted = useSelector(
    (state) => state.shortlisted
  );

  return (
    <nav>

      <h2 className="logo">
        Recruitment Management
      </h2>

      <div className="nav-links">

        <Link to="/">Home</Link>

        <Link to="/candidates">
          Candidates
        </Link>

        {user && (
          <Link to="/shortlisted">
            Shortlisted ({shortlisted.length})
          </Link>
        )}

        {!user && (
          <>
            <Link to="/signup">
              Signup
            </Link>

            <Link to="/login">
              Login
            </Link>
          </>
        )}

        {user && (
          <Link to="/logout">
            Logout
          </Link>
        )}

      </div>

    </nav>
  );
}

export default Navbar;