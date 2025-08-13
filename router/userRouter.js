import express, { Router } from "express"
import User from "../models/userModel.js"
import md5 from "md5"
import jwt from "jsonwebtoken"
const userRouter = express.Router()

userRouter.get("/",async(req,res) =>{
    const foundUsers = await User.find()
    res.send(foundUsers)
})
userRouter.get("/:id",async(req,res) =>{
    const id = req.params.id
    const foundUser = await User.findById(id)
    if(!foundUser){
     return   res.send("user not found")
    }
    res.send(foundUser)
})
userRouter.post("/sign-up",async(req,res) => {
    const {name,email,password,role} = req.body
    const foundUser = await User.findOne({email}) 
    if(foundUser){
      return   res.send("user already exists")
    } 
    const hashPassword = md5(password)
    const createdUser = await User.create({
        name:name,
        email:email,
        password:hashPassword,
        role: role ||"student"

    })
       const token = jwt.sign({userId:createdUser._id,role:createdUser.role},process.env.JWT_SECRET,{
        expiresIn:"1h"
       })
       res.send({message:"sign-up successfull",token,createdUser})
    
})
userRouter.post("/login",async(req,res) => {
    const {email,password} = req.body
    const user = await User.findOne({email})
    if(!user){
      return  res.send("invalid credentials")
    }
    const hashPassword = md5(password)
    const foundUser = await User.findOne({email,password:hashPassword})
    if(!foundUser){
        return res.send("invalid credentials")
    }
    const token = jwt.sign({userId:foundUser._id},process.env.JWT_SECRET,{
        expiresIn:"1h"
    })
    res.send({message:"login successfull",token,user:foundUser})

})

userRouter.patch("/:id",async(req,res) =>{
    const id = req.params.id
    const data = req.body
    const foundUser = await User.findById(id)
    if(!foundUser){
       return res.send("user not found")
    }
    const updatedUser = await User.findByIdAndUpdate(id,data,{returnDocument:"after"})
    res.send(updatedUser)
})


userRouter.delete("/:id",async(req,res) =>{
    const id = req.params.id
    const deletedUser = await User.findByIdAndDelete(id)
    res.send(deletedUser)
})



export default userRouter