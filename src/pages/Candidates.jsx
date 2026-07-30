import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

import CandidateCard from "../components/CandidateCard";
import SearchBar from "../components/SearchBar";
import Filter from "../components/Filter";

function Candidates() {

  const [candidates, setCandidates] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    getCandidates();
  }, []);

  async function getCandidates() {
    const response = await api.get("/candidates");
    setCandidates(response.data);
  }

  async function deleteCandidate(id) {
    await api.delete(`/candidates/${id}`);

    setCandidates(
      candidates.filter((candidate) => candidate.id !== id)
    );
  }

  const filteredCandidates = candidates.filter((candidate) => {

    const searchMatch =
      candidate.name
        .toLowerCase()
        .includes(search.toLowerCase());

    const filterMatch =
      filter === "All" ||
      candidate.skill === filter;

    return searchMatch && filterMatch;

  });

  return (
    <div>

      <h1>Candidates</h1>

      <Link
        to="/add-candidate"
        className="add-btn"
      >
        Add Candidate
      </Link>

      <div className="filters">

        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <Filter
          filter={filter}
          setFilter={setFilter}
        />

      </div>

      <div className="destinations">

        {filteredCandidates.map((candidate) => (

          <CandidateCard
            key={candidate.id}
            candidate={candidate}
            onDelete={deleteCandidate}
          />

        ))}

      </div>

    </div>
  );
}

export default Candidates;