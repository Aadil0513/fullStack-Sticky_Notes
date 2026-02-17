import { UserModel } from "../models/user.js";
import { OtpModel } from "../models/otp.js";

import nodemailer from "nodemailer";

import bcrypt from "bcrypt";

import { v4 as uuidv4 } from "uuid";

import jwt from "jsonwebtoken";


// signup controller
export const signupController = async (req, res) => {
  try {
    const { name, phoneNumber, email, password } = req.body;

    if (!name || !phoneNumber || !email || !password) {
      return res.json({
        message: "required feids are missing!",
        status: false,
        data: null,
      });
    }

    // user find by email
    const user = await UserModel.findOne({ email });
    if (user) {
      return res.json({
        message: "email already exist",
        status: false,
      });
    }

    const hashPassword = await bcrypt.hash(password, 10);
    // console.log("hashpassword" , hashPassword)

    const userData = {
      ...req.body,
      password: hashPassword,
    };

    const otp = uuidv4().slice(0, 6);

    console.log("otp", otp);

    // send verify email
    const transporter = nodemailer.createTransport({
      service: "Gmail",
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: process.env.EMAIL,
        pass: process.env.PASSWORD,
      },
    });

    transporter.sendMail({
      subject: "verify email",
      from: process.env.EMAIL,
      to: email,

      html: `
    
   <!doctype html>
<html lang="en">

<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>OTP Verification</title>

<style>
  body {
    margin: 0;
    padding: 0;
    background: #f5f6fa;
    font-family: Arial, Helvetica, sans-serif;
  }

  .container {
    max-width: 480px;
    margin: 40px auto;
    background: #ffffff;
    border-radius: 10px;
    padding: 28px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.08);
  }

  h2 {
    margin: 0 0 10px;
    font-size: 20px;
    color: #222;
  }

  p {
    color: #555;
    font-size: 14px;
    line-height: 1.5;
  }

  .otp-btn {
    display: inline-block;
    margin: 20px 0;
    padding: 14px 26px;
    background: #4a6cf7;
    color: #ffffff;
    font-size: 22px;
    font-weight: bold;
    border-radius: 8px;
    text-decoration: none;
    letter-spacing: 4px;
  }

  .footer {
    margin-top: 20px;
    text-align: center;
    color: #999;
    font-size: 12px;
  }
</style>
</head>

<body>

<div class="container">
  <h2>Hello ${name}</h2>

  <p>Your OTP code for verifying your request at <b>@dz Solutions</b> is shown below.  
  This code is valid for 10mins minutes.</p>

  <!-- OTP BUTTON -->
  <a class="otp-btn">${otp}</a>

  <p>If you didn’t request this operation, you can safely ignore this message.</p>

  <div class="footer">
    © ${new Date().getFullYear()}  @dz Solutions
  </div>
</div>

</body>
</html>


    
    `,
    });

    const otpObj = {
      email,
      otp,
    };
    await OtpModel.create(otpObj);

    await UserModel.create(userData);
    res.json({
      message: "user signup successfully",
      status: true,
    });
  } catch (error) {
    res.json({
      message: error.message || "something went wrong !",
      status: false,
      data: null,
    });
  }
};

// otp verification

export const otpController = async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.json({
        message: "required fields are missing!",
        status: false,
      });
    }

    const isExist = await OtpModel.findOne({ email, isUsed: false }).sort({
      createdAt: -1,
    });

    // console.log("isExist", isExist);

    if (!isExist) {
      return res.json({
        message: "Invalid opt!",
        status: false,
        data: null,
      });
    }

    if (isExist.otp !== otp) {
      return res.json({
        message: "Invalid opt!",
        status: false,
        data: null,
      });
    }

    await OtpModel.findOneAndUpdate(isExist._id, { isUsed: true });

    await UserModel.findOneAndUpdate({ email }, { isVerified: true });

    // otp verify
    return res.json({
      message: "verified OTP",
      status: true,
    });
  } catch (error) {
    res.json({
      message: error.message || "something went wrong !",
      status: false,
      data: null,
    });
  }
};

// resend otp

export const resetController = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.json({
        message: "required fields are missing!",
        status: false,
      });
    }

    const user = await UserModel.findOne({ email });

    if (!user) {
      return res.json({
        message: "Invalid email",
        status: false,
        data: null,
      });
    }

    const otp = uuidv4().slice(0, 6);

    // console.log("otp", otp);

    // send verify email
    const transporter = nodemailer.createTransport({
      service: "Gmail",
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: process.env.EMAIL,
        pass: process.env.PASSWORD,
      },
    });

    transporter.sendMail({
      subject: "resend otp on email",
      from: process.env.EMAIL,
      to: email,

      html: `
    
   <!doctype html>
<html lang="en">

<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>OTP Verification</title>

<style>
  body {
    margin: 0;
    padding: 0;
    background: #f5f6fa;
    font-family: Arial, Helvetica, sans-serif;
  }

  .container {
    max-width: 480px;
    margin: 40px auto;
    background: #ffffff;
    border-radius: 10px;
    padding: 28px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.08);
  }

  h2 {
    margin: 0 0 10px;
    font-size: 20px;
    color: #222;
  }

  p {
    color: #555;
    font-size: 14px;
    line-height: 1.5;
  }

  .otp-btn {
    display: inline-block;
    margin: 20px 0;
    padding: 14px 26px;
    background: #4a6cf7;
    color: #ffffff;
    font-size: 22px;
    font-weight: bold;
    border-radius: 8px;
    text-decoration: none;
    letter-spacing: 4px;
  }

  .footer {
    margin-top: 20px;
    text-align: center;
    color: #999;
    font-size: 12px;
  }
</style>
</head>

<body>

<div class="container">
  <h2>Hello ${user.name}</h2>

  <p>Your OTP code for verifying your request at <b>@dz Solutions</b> is shown below.  
  This code is valid for 10mins minutes.</p>

  <!-- OTP BUTTON -->
  <a class="otp-btn">${otp}</a>

  <p>If you didn’t request this operation, you can safely ignore this message.</p>

  <div class="footer">
    © ${new Date().getFullYear()}  @dz Solutions
  </div>
</div>

</body>
</html>


    
    `,
    });

    const otpObj = {
      email,
      otp,
    };
    await OtpModel.create(otpObj);

    // otp reset
    return res.json({
      message: "RESET OTP SUCCESSFULLY",
      stats: true,
    });
  } catch (error) {
    res.json({
      message: error.message || "something went wrong !",
      status: false,
      data: null,
    });
  }
};

// login controller
export const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.json({
        message: "required feids are missing!",
        status: false,
        data: null,
      });
    }

    // user find by email
    const user = await UserModel.findOne({ email });
    if (!user) {
      return res.json({
        message: "invalid email or password",
        status: false,
      });
    }

    const comparePassword = await bcrypt.compare(password, user.password);

    // console.log(user.password)
    // console.log(password)
    // console.log("comparePassword", comparePassword);

    if (!comparePassword) {
      return res.json({
        message: "invalid email or password",
        status: false,
      });
    }

    if (!user.isVerified) {
      return res.json({
        message: "your email is not verified please verifiy your email",
        status: false,
      });
    }

    const secret_key = process.env.SECRET_KEY;
    const token = jwt.sign({ id: user._id }, secret_key, {
      expiresIn: "24h",
    });

    const userData = {
      name: user.name,
      password: user.password,
      email: user.email,
      phoneNumber: user.phoneNumber,
      id: user.id,
    };

    res.json({
      message: "user login successfully",
      status: true,
      data: userData,
      token,
    });
  } catch (error) {
    res.json({
      message: error.message || "something went wrong !",
      status: false,
      data: null,
    });
  }
};

// forgetpassword controller 
export const forgetPassController = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.json({
        message: "required feids are missing!",
        status: false,
        data: null,
      });
    }

    // user find by email
    const user = await UserModel.findOne({ email });
    if (!user) {
      return res.json({
        message: "invalid email address",
        status: false,
      });
    }

    const secret_key = process.env.SECRET_KEY;
    const token = jwt.sign({ id: user._id, email: user.email }, secret_key, {
      expiresIn: "10m",
    });

    const FE_URL = `${process.env.FRONTEND_URL}changePassword?q=${token}`;
    // send link password to email
    const transporter = nodemailer.createTransport({
      service: "Gmail",
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: process.env.EMAIL,
        pass: process.env.PASSWORD,
      },
    });

    transporter.sendMail({
      subject: "forgetpassword Link",
      from: process.env.EMAIL,
      to: email,
      html: `<html>
      <body>
        <button> <a href =${FE_URL} target= _blank > Change password </button>
      </body>
      </html>`,
    });

    return res.json({
      message: "forget password link send to your  email",
      status: true,
      // data: null,
    });
  } catch (error) {
    res.json({
      message: error.message || "something went wrong !",
      status: false,
      data: null,
    });
  }
};


//  change password controller 
export const changePassController = async (req, res) => {
  try {
    const { token  , newPassword } = req.body;

    if (!token || !newPassword ) {
      return res.json({
        message: "required feids are missing!",
        status: false,
        data: null,
      });
    }


    const verifyToken = jwt.verify(token , process.env.SECRET_KEY)
    // user find by email

    console.log("token verify" ,verifyToken )

  
    // const user = await UserModel.findOne({ email });
    if (!verifyToken.email || !verifyToken.id) {
      return res.json({
        message: "invalid token",
        status: false,
      });
    }

    const hashPassword = await bcrypt.hash(newPassword , 10)

    await UserModel.findByIdAndUpdate(verifyToken.id ,{password :hashPassword})

   

    return res.json({
      message: "successfully password changed!  ",
      status: true,
      // data: null,
    });
  } catch (error) {
    res.json({
      message:  error.message || "something went wrong !",
      status: false,
      data: null,
    });
  }
};

// image upload controller 


export const imgUploadController  = (req , res)=>{

  

}