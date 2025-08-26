import Register from './pages/Register';
import Login from './pages/Login';
import Workouts from './pages/Workouts';
import AddWorkout from './pages/AddWorkout';
import Logout from './pages/Logout';
import AppNavbar from './components/AppNavbar';

import { Container } from "react-bootstrap";
import { BrowserRouter as Router } from "react-router-dom";
import { Route, Routes } from "react-router-dom";
import { useState, useEffect } from "react";
import { UserProvider } from "./context/UserContext";

function App() {
  const API_URL = process.env.REACT_APP_API_BASE_URL;

  const [user, setUser] = useState({ id: null }); 
  function unsetUser (){
    localStorage.clear();
   
  };

  useEffect(() => {
    retrieveUserDetails();
  }, []); 

  useEffect(() => {
    console.log(user);
    console.log(localStorage);
  }, [user]);

  function retrieveUserDetails() {
      fetch(`${API_URL}users/details`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      })
        .then((res) => res.json())
        .then((data) => {
          console.log(data);
          if(typeof user !== "undefined"){
          setUser({
            id: data.user.id,
          })
        }
        else {
          setUser({
            id: null  
        })     
        }
      })

    }

  return (
    <>
      <UserProvider value={{ user, setUser, unsetUser }}>
        <Router>
          <AppNavbar />
          <Container>
            <Routes>
              <Route path="/register" element={<Register />} />
              <Route path="/login" element={<Login />} />
              <Route path="/workouts" element={<Workouts />} />
              <Route path="/addWorkout" element={<AddWorkout />} />
              <Route path="/logout" element={<Logout />} />
            </Routes>
          </Container>
        </Router>
      </UserProvider>
    </>
  );
}

export default App;
