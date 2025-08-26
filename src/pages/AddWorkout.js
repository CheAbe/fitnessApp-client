import { useState, useContext } from 'react';
import { Form, Button, Modal } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom'; 
import UserContext from '../context/UserContext'; 

export default function AddWorkout() {
  const API_URL = process.env.REACT_APP_API_BASE_URL; 

  const navigate = useNavigate();
  const { user } = useContext(UserContext); 
 

  const [name, setName] = useState('');
  const [duration, setDuration] = useState('');
  const [dateAdded, setDateAdded] = useState('');
  const [status, setStatus] = useState('pending');
  const [showModal, setShowModal] = useState(false);
  const [modalMessage, setModalMessage] = useState('');

  
  const createWorkout = (e) => {
    e.preventDefault();

    const token = localStorage.getItem('token'); 

    fetch(`${API_URL}workouts/addWorkout`, {
      method: 'POST',
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`,
      },
      body: JSON.stringify({
        userId: user.id,
        name: name,
        duration: duration,
        dateAdded: dateAdded,
        status: status,
      }),
    })
    .then((res) => res.json())
    .then((data) => {
      console.log("Response from API:", data);

      if (data.message === "Workout already exists") {
        setModalMessage("Error: Workout already exists.");
      } else if (data.success) {
        setName("");
        setDuration("");
        setDateAdded("");
        setStatus("pending");

        setModalMessage("Workout added successfully!");
        // Show modal first
        setShowModal(true);
        // Navigate after the modal shows
        setTimeout(() => navigate("/workouts"), 1000);
      } else {
        setModalMessage("Something went wrong. Please try again.");
        setShowModal(true);
      }
    })
    .catch((error) => {
      console.error("Error during workout creation:", error);
      setModalMessage("There was an issue creating the workout.");
      setShowModal(true);
    });
  };

  // Handle modal close
  const handleClose = () => setShowModal(false);

  return (
    <div>
      <h1>Add New Workout</h1>
      <Form onSubmit={createWorkout}>
        <Form.Group className="mb-3" controlId="formBasicName">
          <Form.Label>Name</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter workout name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formBasicDuration">
          <Form.Label>Duration (in minutes)</Form.Label>
          <Form.Control
            type="number"
            placeholder="Enter duration"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formBasicDate">
          <Form.Label>Date Added</Form.Label>
          <Form.Control
            type="date"
            value={dateAdded}
            onChange={(e) => setDateAdded(e.target.value)}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formBasicStatus">
          <Form.Label>Status</Form.Label>
          <Form.Control
            as="select"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            required
          >
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </Form.Control>
        </Form.Group>

        <Button variant="primary" type="submit">
          Add Workout
        </Button>
      </Form>

      {/* Modal for showing success/error message */}
      <Modal show={showModal} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Workout Status</Modal.Title>
        </Modal.Header>
        <Modal.Body>{modalMessage}</Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}