import React, { useEffect, useState } from "react";
import "./otp.css";

import axios from "axios"
import { useLocation, useNavigate } from "react-router-dom";

const OTPVerify = () => {
  const [otp, setOtp] = useState("");



const nevigate = useNavigate()
 const location = useLocation()

 const email = location?.state?.email

 console.log("locatrion" , email)

 useEffect(()=>{
  if(!email){

    nevigate("/")


  }

 },[])

  
 const body = {
  email ,
  otp
 }
  
  const handleVerify = async  () =>{
    
    // console.log("otp" , otp)
     if (!otp) {
      return alert("OTP is required!.");
      
    }   
//    call verify otp 
    const url = `http://localhost:5000/api/otp-verify`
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
  }

    
  const resetOTP = async ()=>{

     if (!email) {
      return alert("OTP is required!.");
      
    } 
    
    
   const  body = {
      email : location.state.email 
    }
//    call verify otp 
    const url = `http://localhost:5000/api/reset-otp`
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
    
    


  }

  return (
    <div className="otp-container">
      <h2>OTP Verification</h2>
      <p>Please enter the verification code sent to your email</p>

      <input
        type="text"
        value={otp}
        maxLength={6}
        className="otp-full-input"
        placeholder="Enter OTP"
        onChange={(e) => {
          const value = e.target.value;
          setOtp(value);
        }}
      />

      <button className="verify-btn" onClick={handleVerify}>
        Verify OTP
      </button>

      <p className="resend-text">
        Didn’t receive the code?{" "}
        <span className="resend-link"  onClick={resetOTP} >
          Resend OTP
        </span>
      </p>
    </div>
  );
};

export default OTPVerify;
