import mongoose from "mongoose";
import express from "express";
import Application from "../models/applicationModel.js";
import Job from "../models/jobModel.js";
import authMiddleWare from "../middleWare/authMiddleWare.js";

const applicationRouter = express.Router()

applicationRouter.get("/",async(req,res) =>{
    const foundApplications = await Application.find()
    res.send(foundApplications)

})
applicationRouter.get("/:id",async(req,res) =>{
    const id = req.params.id
    const foundApplication = await Application.findById(id)
    if(!foundApplication){
        return res.send("application not found")
    }
    res.send(foundApplication)
})

applicationRouter.post("/" ,authMiddleWare,async(req,res) =>{
    const data = req.body
    const studentId = req.user.userId
    const jobId = req.body.jobId
    const role = req.user.role
    
if(role !== "student"){
    return res.send("only student can apply")
}
   

    const foundJob = await Job.findById(jobId)
    if(!foundJob){
        return res.send("job not found")
    }
    const foundApplication = await Application.findOne({
        
       userId: studentId,
       jobId:jobId
    })
    if(foundApplication){
        return res.send("application already exist")
    }
    const createdApplication = await Application.create({
        ...data,
        userId: studentId,
        jobId:jobId
    })
    res.send(createdApplication)
})

applicationRouter.patch("/:id",authMiddleWare,async(req,res) =>{
    const id = req.params.id
    const data = req.body
    const status = req.body
    if(status && req.user.role !=="manager"){
        res.send("status can change only manager")
    }
    const foundApplication = await Application.findById(id)
    if(!foundApplication){
        res.send("application not found")
    }
    const updatedApplication = await Application.findByIdAndUpdate(id,data,{returnDocument:"after"})
    res.send(updatedApplication)
})








applicationRouter.delete("/:id",async(req,res) =>{
    const id = req.params.id
    const deleltedApplication = await Application.findByIdAndDelete(id)
    res.send(deleltedApplication)
})



export default applicationRouter