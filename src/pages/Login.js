import { useState, useEffect, useContext } from 'react';
import {Button, Form} from 'react-bootstrap';
import { Navigate } from 'react-router-dom'; 
import UserContext from "../context/UserContext"; 




export default function Login() {

    const API_URL = process.env.REACT_APP_API_BASE_URL;

    const { user, setUser} = useContext(UserContext);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isActive, setIsActive] = useState(false);
    const [loginSuccess, setLoginSuccess] = useState(false);
    

useEffect(() => {
 if((email !== "") && (password !== "")){
    setIsActive(true);
  }
  else{
    setIsActive(false);
  }

  }, [email, password]);


function authenticate(e) {
    e.preventDefault();

    fetch(`${API_URL}users/login`, {
      method: "POST",
      headers: {
        "Content-Type" : "application/json"
      },
      body: JSON.stringify({
        email: email,
        password: password
      })
    })
    .then(res => res.json())
    .then(data => {
      if(data.access){
        //console.log("Token:", data.access) 
    
        localStorage.setItem('token', data.access);
        retrieveUserDetails(data.access);
        
        setEmail('');
        setPassword('');

        alert("Thank you for logging in")
        
      }
      else if(data.message === "Incorrect email or password"){
        alert(data.message)
      }
      else {
        alert( `${email} does not exist`)
      }
      
  
    });
  
}

  function retrieveUserDetails(token) {
    fetch(`${API_URL}users/details`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
    .then(res => res.json())
    .then(data => {
       console.log("API Response:", data);
      setUser({
        id: data.user.id,
      });
      setLoginSuccess(true); 
    });
  }

  if (loginSuccess) {
    return <Navigate to="/workouts" />
  }



  return (
     
    <Form onSubmit = {(e) => authenticate(e)}>
    <h1 className="my-5 text-center">Login</h1>
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Email address</Form.Label>
        <Form.Control 
            type="email" 
            placeholder="Enter email" 
            required
            value = {email}
            onChange = {e => {setEmail(e.target.value)}}
          />
        </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicPassword">
        <Form.Label>Password</Form.Label>
        <Form.Control 
            type="password" 
            placeholder="Password"
            required
            value = {password}
            onChange = {e => {setPassword(e.target.value)}} 
        />
      </Form.Group>
      { isActive ?
                <Button variant="primary" type="submit" id="submitBtnLog">
                    Login
                </Button>
                :
                <Button variant="primary" type="submit" id="submitBtnLog" disabled>
                    Login
                </Button>  
      }   
    </Form>

  );
}