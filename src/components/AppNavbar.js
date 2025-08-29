import { useContext } from 'react';
import { Container, Navbar, Nav} from 'react-bootstrap';
import { Link, NavLink } from 'react-router-dom';

import UserContext from '../context/UserContext';

export default function AppNavbar() {

 const { user } = useContext(UserContext);
 //console.log("User in AppNavbar:", user);


  return (
    <Navbar expand="lg" className="bg-light">
        <Container className="ms-0">
          <Navbar.Brand as={Link} to="/">Fitness Tracker</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
                          
             {user && user.id ? (
              <>
              <Nav.Link as={NavLink} to="/getMyWorkouts" exact="true">My Workout</Nav.Link>
              <Nav.Link as={NavLink} to="/addWorkout" exact="true">Add Workout</Nav.Link>
              <Nav.Link as={NavLink} to="/logout" exact="true">Logout</Nav.Link>

              </>
              ) : (
              <>
              <Nav.Link as={NavLink} to="/login" exact="true">Login</Nav.Link>
              <Nav.Link as={NavLink} to="/register" exact="true">Register</Nav.Link>
              
              </>
            )}
            </Nav>
           
          </Navbar.Collapse>
        </Container>
      </Navbar>
  )
}
