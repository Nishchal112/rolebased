import express from "express";
import { addReading, getMyReadings, getAllReadings } from "../Controllers/readingController.js";
import validateToken from "../middleware/validateTokenHandler.js";
import auth from "../middleware/authrolemid.js";

const router = express.Router();

// User endpoints
router.post("/",validateToken, auth('user'), addReading);
// router.get("/", validateToken,auth('user'), getMyReadings);

router.get("/myreadings", validateToken,auth('user'), getMyReadings);

// Admin endpoint
router.get("/all", validateToken, auth("admin"), getAllReadings);

export default router;
