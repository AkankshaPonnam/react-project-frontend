import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../services/api";

function CandidatesDetails() {
  const { id } = useParams();
  const [candidate, setCandidate] = useState(null);

  useEffect(() => {
    getCandidate();
  }, []);

  async function getCandidate() {
    try {
      const response = await api.get(`/candidates/${id}`);
      setCandidate(response.data);
    } catch (error) {
      console.log(error);
    }
  }

  if (!candidate) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className="details">
      <img src={candidate.image} alt={candidate.name} />

      <h1>{candidate.name}</h1>

      <h3>Email</h3>
      <p>{candidate.email}</p>

      <h3>Phone</h3>
      <p>{candidate.phone}</p>

      <h3>Skill</h3>
      <p>{candidate.skill}</p>

      <h3>Experience</h3>
      <p>{candidate.experience} Years</p>

      <h3>Qualification</h3>
      <p>{candidate.qualification}</p>

      <h3>Location</h3>
      <p>{candidate.location}</p>

      <h3>Status</h3>
      <p>{candidate.status}</p>

      <h3>Expected Salary</h3>
      <p>₹{candidate.salary}</p>

      <h3>Profile Summary</h3>
      <p>{candidate.description}</p>
    </div>
  );
}

export default CandidatesDetails;