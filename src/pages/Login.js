import { useState, useEffect, useContext } from 'react';
import { Button, Form } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import UserContext from "../context/UserContext";

export default function Login() {
  const API_URL = process.env.REACT_APP_API_BASE_URL;
  const { setUser } = useContext(UserContext);
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    setIsActive(email !== "" && password !== "");
  }, [email, password]);

  async function authenticate(e) {
    e.preventDefault();
   

    try {
      const res = await fetch(`${API_URL}users/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Login failed");
        return;
      }

      if (data.access) {
        localStorage.setItem("token", data.access);
        await retrieveUserDetails(data.access);
        setEmail("");
        setPassword("");
        navigate("/getMyWorkouts");
      } else {
        alert("Unexpected response from server");
      }
    } catch (err) {
      alert("Network or server error");
      console.error("Login error:", err);
    } 
  }

  async function retrieveUserDetails(token) {
    try {
      const res = await fetch(`${API_URL}users/details`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok && data.user) {
        setUser({ id: data.user.id });
      } else {
        setUser({ id: null });
      }
    } catch (error) {
      console.error("Error fetching user details:", error);
      setUser({ id: null });
    }
  }

  return (
    <Form onSubmit={authenticate}>
      <h1 className="my-5 text-center">Login</h1>

      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Email address</Form.Label>
        <Form.Control
          type="email"
          placeholder="Enter email"
          required
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicPassword">
        <Form.Label>Password</Form.Label>
        <Form.Control
          type="password"
          placeholder="Password"
          required
          value={password}
          onChange={e => setPassword(e.target.value)}
        />
      </Form.Group>

      <Button variant="primary" type="submit" disabled={!isActive}>
        Login
      </Button>
    </Form>
  );
}