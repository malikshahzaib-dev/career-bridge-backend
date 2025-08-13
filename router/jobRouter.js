import mongoose from "mongoose";
import express from "express"
import Job from "../models/jobModel.js";
import authMiddleWare from "../middleWare/authMiddleWare.js";

const jobRouter = express.Router()

jobRouter.get("/",async(req,res) =>{
   const  foundJobs = await Job.find()
    res.send(foundJobs)
})

jobRouter.get("/:id",async(req,res) =>{
    const id = req.params.id
    const foundJob = await Job.findById(id)
    if(!foundJob){
        res.send("job not found")
    }
    res.send(foundJob)
})

jobRouter.post("/",authMiddleWare,async(req,res) =>{
    const data = req.body
   const role = req.user.role

   const foundJob = await Job.findOne({title:data.title})
   if(foundJob){
    res.send("job already exists")
   }

   if(role !== "manager"){
    return res.send("only job create manager")
   }
   data.createBy = req.user._id

    const createJob = await Job.create(data)
    res.send(createJob)
})

jobRouter.patch("/:id",authMiddleWare,async(req,res) =>{
    const id = req.params.id
    const data = req.body
    const foundJob = await Job.findById(id)
    if(!foundJob){
      return  res.send("job not found")
    }
    const updatedJob = await Job.findByIdAndUpdate(id,data,{returnDocument:"after"})
    res.send(updatedJob)
})


jobRouter.delete("/:id",authMiddleWare,async(req,res) =>{
    const id = req.params.id
const deletedJob = await Job.findByIdAndDelete(id)
res.send(deletedJob)

})

export default jobRouter