import { Link } from "react-router-dom";

function Home() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="home">

      <h1>Recruitment Management System</h1>

      <p>
        Manage candidates, track applications, shortlist talented people,
        and streamline the hiring process.
      </p>

      <img
        src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1200"
        alt="Recruitment"
        className="home-image"
      />

      <br />
      <br />

      <Link to="/candidates" className="home-btn">
        View Candidates
      </Link>

      {!user && (
        <>
          {" "}
          <Link to="/signup" className="home-btn">
            Register
          </Link>
        </>
      )}

    </div>
  );
}

export default Home;