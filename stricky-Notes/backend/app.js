
import dotenv from "dotenv";
dotenv.config();

import express from "express"
import { mongoDB } from "./config/mongoDB.js"
// import dotenv from "dotenv";
import { authRoute } from "./routes/auth.js";
import noteRoute from "./routes/note.js";

// import imageRoute from "./routes/img.js";
import cors from "cors"

// import { cloudinaryConfig } from "./config/cloudinary.js";

// dotenv.config();
// cloudinaryConfig();



const app = express()

const PORT = process.env.PORT || 5000

// mongoDB connect 
mongoDB()

// body parser 
app.use(express.json())
app.use(express.urlencoded({extended: true}))
app.use(cors())

// all route 
app.use( "/api" ,authRoute)
app.use("/api/note", noteRoute)
// app.use("/api/image", imageRoute);


app.get("/" , (req , res)=>{

    res.json({
        message: "sever is running"
    })
})


app.listen(PORT , ()=>console.log(`server is running on http://localhost:${PORT}`))