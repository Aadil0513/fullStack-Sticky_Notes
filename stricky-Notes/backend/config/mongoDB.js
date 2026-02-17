import mongoose from "mongoose";

// import mongodb_URI from "env"


export const mongoDB = () =>{
    
    const URI = process.env.MONGODB_URI

    console.log("URI config" , URI)
    mongoose.connect(URI)
    .then(()=>console.log("✅ mongoDb connected "))
    .catch((error)=>console.log( "❌ mongoDb not connected!" , error.message))
}


