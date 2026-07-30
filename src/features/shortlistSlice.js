import { createSlice } from "@reduxjs/toolkit";

const shortlistSlice = createSlice({
  name: "shortlisted",

  initialState:
    JSON.parse(localStorage.getItem("shortlisted")) || [],

  reducers: {
    addCandidate: (state, action) => {
      const exists = state.find(
        (candidate) => candidate.id === action.payload.id
      );

      if (!exists) {
        state.push(action.payload);

        localStorage.setItem(
          "shortlisted",
          JSON.stringify(state)
        );

        alert("Candidate Shortlisted");
      }
    },

    removeCandidate: (state, action) => {
      const updated = state.filter(
        (candidate) => candidate.id !== action.payload
      );

      localStorage.setItem(
        "shortlisted",
        JSON.stringify(updated)
      );

      return updated;
    },
  },
});

export const {
  addCandidate,
  removeCandidate,
} = shortlistSlice.actions;

export default shortlistSlice.reducer;