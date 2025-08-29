import { Form, Button } from 'react-bootstrap';
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const API_URL = process.env.REACT_APP_API_BASE_URL;
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isActive, setIsActive] = useState(false);
 

  useEffect(() => {
    setIsActive(email !== "" && password !== "" && confirmPassword !== "");
  }, [email, password, confirmPassword]);

  async function registerUser(e) {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }


    try {
      const res = await fetch(`${API_URL}users/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (res.status === 201 && data.message === "User registered successfully") {
        alert(data.message);

        setEmail("");
        setPassword("");
        setConfirmPassword("");

      } else {
        alert(data.message);
      }
    } catch (err) {
      console.error("Error during fetch:", err);
      alert("Something went wrong. Please try again later.");
    } 
  }

  return (
    <Form onSubmit={registerUser}>
      <h1 className="my-5 text-center">Register</h1>

      <Form.Group className="mb-3">
        <Form.Label>Email:</Form.Label>
        <Form.Control
          type="email"
          placeholder="Enter Email"
          required
          value={email}
          onChange={e => setEmail(e.target.value)}
          autoComplete="email" 
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Password:</Form.Label>
        <Form.Control 
          type="password" 
          placeholder="Enter Password" 
          required 
          autoComplete="new-password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Confirm Password:</Form.Label>
        <Form.Control 
          type="password" 
          placeholder="Confirm Password" 
          required 
          autoComplete="new-password"
          value={confirmPassword}
          onChange={e => setConfirmPassword(e.target.value)}
        />
      </Form.Group>

      <Button variant="primary" type="submit" disabled={!isActive}>
        Submit
      </Button>
    </Form>
  );
}