import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function AddCandidate() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    skill: "",
    experience: "",
    qualification: "",
    location: "",
    status: "",
    salary: "",
    image: "",
    description: ""
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    await api.post("/candidates", formData);

    navigate("/candidates");
  }

  return (
    <div className="form-container">

      <h2>Add Candidate</h2>

      <form onSubmit={handleSubmit}>

        <input name="name" placeholder="Candidate Name" onChange={handleChange} />

        <input name="email" placeholder="Email" onChange={handleChange} />

        <input name="phone" placeholder="Phone Number" onChange={handleChange} />

        <input name="skill" placeholder="Skill" onChange={handleChange} />

        <input name="experience" placeholder="Experience" onChange={handleChange} />

        <input name="qualification" placeholder="Qualification" onChange={handleChange} />

        <input name="location" placeholder="Location" onChange={handleChange} />

        <input name="status" placeholder="Status" onChange={handleChange} />

        <input name="salary" placeholder="Expected Salary" onChange={handleChange} />

        <input name="image" placeholder="Image URL" onChange={handleChange} />

        <textarea
          name="description"
          placeholder="Profile Summary"
          onChange={handleChange}
        />

        <button className="submit-btn">
          Add Candidate
        </button>

      </form>

    </div>
  );
}

export default AddCandidate;