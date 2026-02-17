
import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";

import Login from "./pages/login";
import Signup from "./pages/signup";
import { Route, Routes } from "react-router-dom";
import OTPInput from "./pages/otpVerify";
import ForgetPage from "./pages/forgetPassword";
import ChangePassword from "./pages/changePassword";
import Dashboard from "./pages/dashboard";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Routes>

        


        
        <Route index element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/otpVerify" element={<OTPInput />} />
        <Route path="/forgetPassword" element={<ForgetPage />} />
        <Route path="/changePassword" element={<ChangePassword />} />
        <Route path="/dashboard" element={<Dashboard />} />

        




        

      </Routes>
    </>
  );
}

export default App;
