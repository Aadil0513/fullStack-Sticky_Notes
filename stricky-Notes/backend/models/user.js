
import mongoose from "mongoose";


const userSchema = new mongoose.Schema({

   name : {
         type : String ,
         required : true
    } ,

    phoneNumber : {
         type : String ,
         required : true
    } ,

    email : {
         type : String ,
         required : true
    } ,

    password : {
         type : String ,
         required : true
    } ,

     isVerified : {
         type : Boolean ,
         default : false
    } , 
      imageUrl: {
      type: String,
      required: false,
      default: null,
    },
} , { timestamps: true})


export const UserModel = mongoose.model("users1" , userSchema)