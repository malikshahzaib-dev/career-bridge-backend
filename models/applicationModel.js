import mongoose from "mongoose"

const applicationModel = new mongoose.Schema ({

  title: {
    type: String,
    required: true,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  jobId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Job",
    required: true,
  },
 status:{
  type:String,
  enum:["pending","rejected","accepted"],
  default:"pending"
 }
 
});


const Application = mongoose.model("Application",applicationModel)
export default Application