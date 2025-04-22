import React, { useState } from 'react'
import './Login.css'
import logo from '../../assets/logo.png'
import {signin,signup} from '../../firebase' // Import the signup function from firebase.js  


const Login = () => {
  const [SignState, setSignState] = useState("Sign In"); // ✅ moved inside the component
  const [name, setName]= useState(""); // State to store the name for Sign Up 
  const [email, setEmail] = useState(""); // State to store the email
  const [password, setPassword] = useState(""); // State to store the password  



const user_auth=async (event)=>{
  event.preventDefault(); // Prevent the default form submission behavior
if(SignState === "Sign Up") {
  
  await signup(name,email,password);
}
  else
  {
    await signin(email,password); 
 // Call the signup function with name, email, and password
  }

}
  return (
    <div className="login">
      <img src={logo} alt="Logo" className="login-logo" />
      <div className="login-form">
        <h1>{SignState}</h1>
        <form>
          {SignState === "Sign Up" && <input value={name}  onChange={(e)=>{setName(e.target.value)}} type="text" placeholder="Your Name" />}
          <input value={email}  onChange={(e)=>{setEmail(e.target.value)}} type="email" placeholder="Email Address" />
          <input value={password}  onChange={(e)=>{setPassword(e.target.value)}} type="password" placeholder="Password" />
          <button onClick={user_auth}type='submit'>{SignState}</button>
          <div className="form-help">
            <div className="remember">
              <input type="checkbox" />
              <label>Remember Me</label>
            </div>
            <p>Need Help?</p>
          </div>
        </form>
        <div className="form-switch">
          {SignState === "Sign In" ? (
            <p>
              New to Netflix?{" "}
              <span onClick={() => setSignState("Sign Up")}>Sign Up Now</span>
            </p>
          ) : (
            <p>
              Already have an account?{" "}
              <span onClick={() => setSignState("Sign In")}>Sign In Now</span>
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

export default Login
