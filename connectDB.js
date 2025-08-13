import mongoose from "mongoose"

const connectDB = (() =>{
    mongoose.connect("mongodb://localhost:27017/career-bridge").then(() =>{
     console.log("mongodb is connected")
    }).catch(() =>{
        console.log("mongodb is not connected")
    })
}) 
export default connectDB