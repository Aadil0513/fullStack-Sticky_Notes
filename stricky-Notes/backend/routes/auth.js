import express from "express"

import { loginController , signupController , otpController , resetController , forgetPassController ,changePassController } from "../controller/auth.js"


 export const authRoute = express.Router()

 authRoute.post("/login" , loginController)


  authRoute.post("/signup" , signupController)

  authRoute.post("/otp-verify" , otpController)

  authRoute.post("/reset-otp" , resetController)

  authRoute.post("/forget-password" , forgetPassController)
  authRoute.post("/change-password" , changePassController)