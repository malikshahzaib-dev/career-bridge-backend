import mongoose from "mongoose";


const UserModel = new mongoose.Schema({
    name: String,
  email: String,
  password: String,
  role:{
    type:String,
    enum:["student","manager"],
    // default:"manager"
  }
})
const User = mongoose.model("User", UserModel)

export default User