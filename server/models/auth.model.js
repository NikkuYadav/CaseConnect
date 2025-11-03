import mongoose from "mongoose";

const authSchema = new mongoose.Schema({
    userName:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    name:{
        type:String,
        required:true},

     password:{
        type:String,
        required:true
     },
      

})