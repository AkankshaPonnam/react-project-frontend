import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

function EditCandidate() {

  const { id } = useParams();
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

  useEffect(() => {
    getCandidate();
  }, []);

  async function getCandidate() {
    const response = await api.get(`/candidates/${id}`);
    setFormData(response.data);
  }

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    await api.put(`/candidates/${id}`, formData);

    navigate("/candidates");
  }

  return (
    <div className="form-container">

      <h2>Edit Candidate</h2>

      <form onSubmit={handleSubmit}>

        <input name="name" value={formData.name} onChange={handleChange} />

        <input name="email" value={formData.email} onChange={handleChange} />

        <input name="phone" value={formData.phone} onChange={handleChange} />

        <input name="skill" value={formData.skill} onChange={handleChange} />

        <input name="experience" value={formData.experience} onChange={handleChange} />

        <input name="qualification" value={formData.qualification} onChange={handleChange} />

        <input name="location" value={formData.location} onChange={handleChange} />

        <input name="status" value={formData.status} onChange={handleChange} />

        <input name="salary" value={formData.salary} onChange={handleChange} />

        <input name="image" value={formData.image} onChange={handleChange} />

        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
        />

        <button className="submit-btn">
          Update Candidate
        </button>

      </form>

    </div>
  );
}

export default EditCandidate;