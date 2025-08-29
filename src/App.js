
import Register from './pages/Register';
import Login from './pages/Login';
import GetMyWorkouts from './pages/GetMyWorkouts';
import AddWorkout from './pages/AddWorkout';
import Logout from './pages/Logout';
import AppNavbar from './components/AppNavbar';
import { Navigate } from "react-router-dom";


import { Container } from "react-bootstrap";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { useState, useEffect } from "react";
import { UserProvider } from "./context/UserContext";

function App() {
  const API_URL = process.env.REACT_APP_API_BASE_URL;

  const [user, setUser] = useState({ id: null });
 

  function unsetUser() {
    localStorage.clear();
    setUser({ id: null });
  };

  useEffect(() => {
    retrieveUserDetails();
  }, []);

  function retrieveUserDetails() {
    const token = localStorage.getItem("token");
    if (!token) {
      setUser({ id: null });
      return;
    }

    fetch(`${API_URL}users/details`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then((res) => {
        if (!res.ok) {
          alert("Failed to fetch user details");
        }
        return res.json();
      })
      .then((data) => {
        if (data && data.user && data.user.id) {
          setUser({ id: data.user.id });
        } else {
          setUser({ id: null });
        }
      })
      .catch((err) => {
        console.error("Error retrieving user details:", err);
        setUser({ id: null });
      })
  }



  return (
    <UserProvider value={{ user, setUser, unsetUser }}>
      <Router>
        <AppNavbar />
        <Container className="mt-3">
          <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/getMyWorkouts" element={<GetMyWorkouts />} />
          <Route path="/addWorkout" element={<AddWorkout />} />
          <Route path="/logout" element={<Logout />} />
          </Routes>
        </Container>
      </Router>
    </UserProvider>
  );
}

export default App;