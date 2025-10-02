// const asyncHandler = require("express-async-handler");
// const jwt = require("jsonwebtoken");
import asyncHandler from "express-async-handler";
import jwt from "jsonwebtoken";

const validateToken = asyncHandler(async (req, res, next) => {
    let token;
    let authHeader = req.headers.Authorization || req.headers.authorization;
  
    if (!authHeader || !authHeader.startsWith("Bearer")) {
      res.status(401);
      throw new Error("User not authorized or token missing");
    }
  
    token = authHeader.split(" ")[1];
  
    jwt.verify(token, "secret", (err, decoded) => {
      if (err) {
        res.status(401);
        throw new Error("User not authorized!");
      }
      req.user = decoded.user;
      next();
    });
  });

// module.exports = validateToken;
export default validateToken;