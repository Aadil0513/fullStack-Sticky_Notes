import React, { useState } from "react";
import "./forgetPassword.css";

import { Link} from "react-router-dom";


import axios from "axios"

export default function ForgetPage() {
  const [email, setEmail] = useState("");
;

 

  const handleSubmit = async (e) => {
    e.preventDefault();
   

 

     if (!email) {
      return alert("email is required!.");
      
    } 
    
    
   const  body = {
      email , 
    }
//    call  forget password api  
    const url = `http://localhost:5000/api/forget-password`
    const response = await axios.post(url , body)

    console.log("response" ,response)
     
    if(response.data.status){

      // console.log("successfully ")
      alert(response.data.message)

    // nevigate("/")

    }
    else{
      
      alert(response.data.message)
    }


  };

  return (
    <div className="fp-container">
      <div className="fp-card">
        <h1 className="fp-title">Forgot Password</h1>
        <p className="fp-subtext">
          Enter your email and we'll send reset password link.
        </p>

        <form onSubmit={handleSubmit} noValidate>
          <label htmlFor="email" className="fp-label">Email Address</label>

          <input
            id="email"
            type="email"
         
            placeholder="you@example.com"
            value={email}
            className="fp-input , fp-input:focus"
            onChange={(e) => setEmail(e.target.value)}
          />

          

          <button className="fp-button">
            {"Send Reset Link"}
          </button>
        </form>

      

        <div className="fp-footer">
          

           <Link to={"/signup"}>Back to Sign In</Link>
        </div>
      </div>
    </div>
  );
}
