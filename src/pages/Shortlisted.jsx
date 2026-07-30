import {
  useSelector,
  useDispatch,
} from "react-redux";

import { removeCandidate } from "../features/shortlistSlice";

function Shortlisted() {

  const shortlisted = useSelector(
    (state) => state.shortlisted
  );

  const dispatch = useDispatch();

  return (
    <div className="favorites-container">

      <h1>Shortlisted Candidates</h1>

      {shortlisted.length === 0 ? (

        <h2>No Candidates Shortlisted</h2>

      ) : (

        <div className="favorites-grid">

          {shortlisted.map((candidate) => (

            <div
              key={candidate.id}
              className="favorite-card"
            >

              <img
                src={candidate.image}
                alt={candidate.name}
              />

              <div className="favorite-content">

                <h2>{candidate.name}</h2>

                <p>{candidate.skill}</p>

                <p>{candidate.location}</p>

                <p>{candidate.experience} Years</p>

                <button
                  onClick={() =>
                    dispatch(
                      removeCandidate(candidate.id)
                    )
                  }
                >
                  Remove
                </button>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default Shortlisted;