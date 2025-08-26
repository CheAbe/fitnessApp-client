import { useState, useEffect, useContext } from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import UserContext from '../context/UserContext';

export default function Workouts() {
  const API_URL = process.env.REACT_APP_API_BASE_URL;
  const { user } = useContext(UserContext);
  const [workouts, setWorkouts] = useState([]); 
  const [error, setError] = useState(null);     

  const fetchWorkouts = () => {
    const token = localStorage.getItem('token'); 

    // If no token, set an error message
    if (!token) {
      setError('No authentication token found.');
      return;
    }

    console.log("Token:", token); 

    fetch(`${API_URL}workouts/getMyWorkouts`, {
      headers: {
        Authorization: `Bearer ${token}`, 
      },
    })
      .then(res => res.json())
      .then((data) => {
        if (data.workouts && Array.isArray(data.workouts)) {
          if (data.workouts.length > 0) {
            setWorkouts(data.workouts);
            setError(null); 
          } else {
            setWorkouts([]); 
            setError('No workouts found.');
          }
        } 
      })
      .catch((err) => {
        setError(err.message); 
        console.error('Error fetching workouts:', err);
      });
  };

  useEffect(() => {
    if (user && user.id) { 
      fetchWorkouts();
    }
  }, [user]); 

  const formatDate = (date) => {
    return new Date(date).toISOString().slice(0, 10); 
  };

  return (
    <Container>
      <Row>
        <h2>My Workout Summary</h2>
        {error && <Col><p>{error}</p></Col>}  
        {workouts.length === 0 && !error ? (
          <Col>No workouts found</Col>
        ) : (
          workouts.map((workout) => (
            <Col key={workout._id} md={4}>
              <Card>
                <Card.Body>
                  <Card.Title>{workout.name}</Card.Title>
                  <Card.Subtitle>Duration:</Card.Subtitle>
                  <Card.Text>{workout.duration} minutes</Card.Text>
                  <Card.Subtitle>Date Added:</Card.Subtitle>
                  <Card.Text>{formatDate(workout.dateAdded)}</Card.Text>
                  <Card.Subtitle>Status:</Card.Subtitle>
                  <Card.Text>{workout.status}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))
        )}
      </Row>
    </Container>
  );
}