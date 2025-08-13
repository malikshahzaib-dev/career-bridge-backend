import express from "express"
import connectDB from "./connectDB.js"
import userRouter from "./router/userRouter.js"
import applicationRouter from "./router/applicationRouter.js"
import jobRouter from "./router/jobRouter.js"
import { configDotenv } from "dotenv"
import authMiddleWare from "./middleWare/authMiddleWare.js"


const app = express()
configDotenv()
connectDB()



app.use(express.json())
app.get("/", async (req, res) => {
    res.send("")
})

app.use("/users",userRouter)
app.use("/applications",applicationRouter)
app.use("/jobs",jobRouter)





app.listen(3000, () => {  
    console.log("server is online")
})