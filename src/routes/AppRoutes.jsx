import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Candidates from "../pages/Candidates";
import CandidatesDetails from "../pages/CandidatesDetails";
import AddCandidate from "../pages/AddCandidate";
import EditCandidate from "../pages/EditCandidate";
import Signup from "../pages/Signup";
import Login from "../pages/Login";
import Shortlisted from "../pages/Shortlisted";
import NotFound from "../pages/NotFound";

import ProtectedRoute from "./ProtectedRoute";
import Logout from "../pages/Logout";

function AppRoutes() {
  return (
    <Routes>

      <Route path="/" element={<Home />} />

      <Route
        path="/candidates"
        element={<Candidates />}
      />

      <Route
        path="/candidate/:id"
        element={<CandidatesDetails />}
      />

      <Route
        path="/signup"
        element={<Signup />}
      />

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/logout"
        element={<Logout />}
      />

      <Route
        path="/add-candidate"
        element={
          <ProtectedRoute>
            <AddCandidate />
          </ProtectedRoute>
        }
      />

      <Route
        path="/edit-candidate/:id"
        element={
          <ProtectedRoute>
            <EditCandidate />
          </ProtectedRoute>
        }
      />

      <Route
        path="/shortlisted"
        element={
          <ProtectedRoute>
            <Shortlisted />
          </ProtectedRoute>
        }
      />

      <Route
        path="*"
        element={<NotFound />}
      />

    </Routes>
  );
}

export default AppRoutes;