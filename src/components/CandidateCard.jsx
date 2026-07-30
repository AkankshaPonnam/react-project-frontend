import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addCandidate } from "../features/shortlistSlice";

function CandidateCard({ candidate, onDelete }) {

  const dispatch = useDispatch();

  return (
    <div className="card">

      <img
        src={candidate.image}
        alt={candidate.name}
      />

      <h3>{candidate.name}</h3>

      <p><b>Skill:</b> {candidate.skill}</p>

      <p><b>Experience:</b> {candidate.experience} Years</p>

      <p><b>Status:</b> {candidate.status}</p>

      <div className="card-actions">

        <Link
          className="view-btn"
          to={`/candidate/${candidate.id}`}
        >
          View
        </Link>

        <Link
          className="edit-btn"
          to={`/edit-candidate/${candidate.id}`}
        >
          Edit
        </Link>

        <button
          className="delete-btn"
          onClick={() => onDelete(candidate.id)}
        >
          Delete
        </button>

      </div>

      <button
        className="favorite-btn"
        onClick={() =>
          dispatch(addCandidate(candidate))
        }
      >
        ⭐ Shortlist Candidate
      </button>

    </div>
  );
}

export default CandidateCard;