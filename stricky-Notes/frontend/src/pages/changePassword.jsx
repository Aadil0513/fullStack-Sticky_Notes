import React, { useState } from "react";
import "./ChangePassword.css";
import { useNavigate, useSearchParams } from "react-router-dom";

import axios from "axios"

export default function ChangePassword() {

  const [newPassword, setnewPassword] = useState("");
;

const nevigate =useNavigate()
  const [URLSearchParams] = useSearchParams()

  // console.log("URLSearchParams" , URLSearchParams.get("q")) 

const token =  URLSearchParams.get("q")
  const handleSubmit = async (e) => {
    e.preventDefault();



  
    
    
   const  body = {
      token ,
      newPassword
    }

   
    console.log("body" , body)
//    change password api
    const url = `http://localhost:5000/api/change-password`
    const response = await axios.post(url , body)

    console.log("response" ,response)
     
    if(response.data.status){

      // console.log("successfully ")
      alert(response.data.message)
       nevigate("/")



    }
    else{
      
      alert(response.data.message)

       
    }


  };

 


  return (
    <div className="cp-container">
      <div className="cp-card">

        <h1 className="cp-title">Change Password</h1>
        <p className="cp-subtext">Update your account password securely.</p>

        <form onSubmit={handleSubmit}>

       

          <label className="cp-label">New Password</label>
          <input
            type="password"
            className="cp-input"
            placeholder="Enter new password"
            value={newPassword}
            onChange={(e) => setnewPassword(e.target.value)}
          />

        


          <button className="cp-button" >
            "Update Password"
          </button>
        </form>

      
      </div>
    </div>
  );
}
