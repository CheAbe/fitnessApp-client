import { Form, Button } from 'react-bootstrap';
import {useState, useEffect} from "react";

export default function Register() {
   
    const API_URL = process.env.REACT_APP_API_BASE_URL;

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
 	const [isActive, setIsActive] = useState(false);


useEffect(() => {

        if ((email !== "") &&  (password !== "") && (confirmPassword !== "")  ){

            setIsActive(true);
        }
        else{
            setIsActive(false)	
        }
        
    }, [email, password, confirmPassword])

function registerUser(e){
	e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

	fetch(`${API_URL}users/register`, {
		method: "POST",
		headers: {
			"Content-Type": "application/json"
		},
		body: JSON.stringify({
			email: email,
			password: password
		})
	})
	.then (res => res.json())
	.then (data => {
            console.log("Server response:", data); 

		if(data.message === "User registered successfully"){
			setEmail("");
			setPassword("");
			setConfirmPassword("");

			alert(data.message);
		}
        else if(data.message === "Email already exists"){
            alert(data.message)
        }
		else {
			alert("Something went wrong")
		}
	})
    .catch(err => {
    console.error("Error during fetch:", err);
    alert("Network or server error");
});
}

return (
	<Form onSubmit = {(e) => registerUser(e)}>
        <h1 className="my-5 text-center">Register</h1>
            
            <Form.Group>
                <Form.Label>Email:</Form.Label>
                <Form.Control 
                    type="email" 
                    placeholder="Enter Email" 
                    required
                    value = {email}
                    onChange = {e => {setEmail(e.target.value)}}
                />
            </Form.Group>
            
            <Form.Group>
                <Form.Label>Password:</Form.Label>
                <Form.Control 
                    type="password" 
                    placeholder="Enter Password" 
                    required 
                    value = {password}
                    onChange = {e => {setPassword(e.target.value)}}
                />
            </Form.Group>
            
            <Form.Group className="mb-3">
                <Form.Label>Confirm Password:</Form.Label>
                <Form.Control 
                    type="password" 
                    placeholder="Confirm Password" 
                    required 
                     value = {confirmPassword}
                    onChange = {e => {setConfirmPassword(e.target.value)}}
                />
            </Form.Group>

            {/*conditional rendering*/}
            { isActive ?
            <Button variant="primary" type="submit" id="submitBtn">
                    Submit
            </Button>
            :
            <Button variant="primary" type="submit" id="submitBtn" disabled>
                    Submit
            </Button>
            }
                     
        </Form>
)
}
	