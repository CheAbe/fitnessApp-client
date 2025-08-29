import { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Form } from 'react-bootstrap';

export default function GetMyWorkouts() {
  const API_URL = process.env.REACT_APP_API_BASE_URL;

  const [workouts, setWorkouts] = useState([]);
  const [editingWorkoutId, setEditingWorkoutId] = useState(null);

  const [editFields, setEditFields] = useState({
    name: '',
    duration: '',
    dateAdded: '',
    status: '',
  });

  const fetchWorkout = async () => {
    const token = localStorage.getItem('token');

    try {
      const response = await fetch(`${API_URL}workouts/getMyWorkouts`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.status === 404) {
        setWorkouts([]);
      } else if (!response.ok) {
        alert(`Server error: ${response.status}`);
      } else {
        const data = await response.json();
        if (Array.isArray(data.workouts)) {
          setWorkouts(data.workouts);
        } else {
          setWorkouts([]);
          alert('Unexpected response from server.');
        }
      }
    } catch (err) {
      console.error('Error fetching workouts:', err);
      alert(err.message);
    }
  };

  useEffect(() => {
    fetchWorkout();
  }, []);

  const formatDate = (date) => {
    return new Date(date).toISOString().slice(0, 10);
  };

  const formatDateForInput = (date) => {
    if (!date) return '';
    return new Date(date).toISOString().slice(0, 10);
  };

  const handleDelete = async (id) => {
    const token = localStorage.getItem('token');
    if (!window.confirm('Are you sure you want to delete this workout?')) return;

    try {
      const response = await fetch(`${API_URL}workouts/deleteWorkout/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        alert('Failed to delete workout');
      } else {
        setWorkouts((prev) => prev.filter((w) => w._id !== id));
      }
    } catch (err) {
      console.error('Error deleting workout:', err);
      alert(err.message);
    }
  };

  const startEditing = (workout) => {
    setEditingWorkoutId(workout._id);
    setEditFields({
      name: workout.name || '',
      duration: workout.duration || '',
      dateAdded: formatDateForInput(workout.dateAdded) || '',
      
    });
  };

  const cancelEditing = () => {
    setEditingWorkoutId(null);
    setEditFields({
      name: '',
      duration: '',
      dateAdded: '',
      
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditFields((prev) => ({ ...prev, [name]: value }));
  };

  const saveUpdate = async (id) => {
    const token = localStorage.getItem('token');
    if (!editFields.name.trim()) {
      alert('Name cannot be empty');
      return;
    }
    if (!editFields.duration || isNaN(editFields.duration) || editFields.duration <= 0) {
      alert('Duration must be a positive number');
      return;
    }
    if (!editFields.dateAdded) {
      alert('Date Added is required');
      return;
    }
    

    try {
      const updatedData = {
        name: editFields.name.trim(),
        duration: Number(editFields.duration),
        dateAdded: new Date(editFields.dateAdded).toISOString(),
        
      };

      const response = await fetch(`${API_URL}workouts/updateWorkout/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(updatedData),
      });

      if (!response.ok) {
        alert('Failed to update workout');
      } else {
        const data = await response.json();
        setWorkouts((prev) =>
          prev.map((w) => (w._id === id ? data.updatedWorkout : w))
        );
        cancelEditing();
      }
    } catch (err) {
      console.error('Error updating workout:', err);
      alert(err.message);
    }
  };

  const markAsCompleted = async (id) => {
    const token = localStorage.getItem('token');

    try {
      const response = await fetch(`${API_URL}workouts/updateWorkout/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: 'completed' }),
      });

      if (!response.ok) {
        alert('Failed to mark as completed');
      } else {
        const data = await response.json();
        setWorkouts((prev) =>
          prev.map((w) => (w._id === id ? data.updatedWorkout : w))
        );
      }
    } catch (err) {
      console.error('Error updating status:', err);
      alert(err.message);
    }
  };

  return (
    <Container>
      <Row className="mb-4">
        <Col>
          <h2>My Workout Summary</h2>
        </Col>
      </Row>

      <Row>
        {workouts.map((workout) => (
          <Col key={workout._id} md={4} className="mb-4">
            <Card>
              <Card.Body>
                {editingWorkoutId === workout._id ? (
                  <>
                    <Form.Group className="mb-2" controlId="editName">
                      <Form.Label>Name</Form.Label>
                      <Form.Control
                        type="text"
                        name="name"
                        value={editFields.name}
                        onChange={handleChange}
                      />
                    </Form.Group>

                    <Form.Group className="mb-2" controlId="editDuration">
                      <Form.Label>Duration (minutes)</Form.Label>
                      <Form.Control
                        type="number"
                        min="1"
                        name="duration"
                        value={editFields.duration}
                        onChange={handleChange}
                      />
                    </Form.Group>

                    <Form.Group className="mb-2" controlId="editDateAdded">
                      <Form.Label>Date Added</Form.Label>
                      <Form.Control
                        type="date"
                        name="dateAdded"
                        value={editFields.dateAdded}
                        onChange={handleChange}
                      />
                    </Form.Group>

                    <Button
                      variant="success"
                      size="sm"
                      onClick={() => saveUpdate(workout._id)}
                      className="me-2"
                    >
                      Save
                    </Button>
                    <Button variant="secondary" size="sm" onClick={cancelEditing}>
                      Cancel
                    </Button>
                  </>
                ) : (
                  <>
                    <Card.Title>{workout.name}</Card.Title>
                    <Card.Subtitle className="mb-2 text-muted">Duration:</Card.Subtitle>
                    <Card.Text>{workout.duration} minutes</Card.Text>
                    <Card.Subtitle className="mb-2 text-muted">Date Added:</Card.Subtitle>
                    <Card.Text>{formatDate(workout.dateAdded)}</Card.Text>
                    <Card.Subtitle className="mb-2 text-muted">Status:</Card.Subtitle>
                    <Card.Text>{workout.status}</Card.Text>

                    {workout.status !== 'completed' && (
                      <Button
                        variant="success"
                        size="sm"
                        className="me-2"
                        onClick={() => markAsCompleted(workout._id)}
                      >
                        Mark as Completed
                      </Button>
                    )}
                    

                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => startEditing(workout)}
                      className="me-2"
                    >
                      Update
                    </Button>

                    

                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => handleDelete(workout._id)}
                    >
                      Delete
                    </Button>
                  </>
                )}
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}