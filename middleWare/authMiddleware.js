import jwt from "jsonwebtoken";
import User from "../models/userModel.js";

const authMiddleWare = (req, res, next) => {
  const authHeader = req.headers.authorization;
  console.log(authHeader, "auth");

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).send({ message: "Token missing or malformed" });
  }

  const token = authHeader.split(" ")[1];
  

  jwt.verify(token, process.env.JWT_SECRET,async (error, decoded) => {
    if (error) {
      return res.status(401).send({ message: "Invalid token" });
    }

    console.log(decoded, "decode");
    const user = await User.findById(decoded.userId)
    
    req.user = {userId:user._id,
      role:user.role
    };
    next(); 
  });
};

export default authMiddleWare;
