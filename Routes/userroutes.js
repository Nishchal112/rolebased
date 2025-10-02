import express from 'express'
import validateToken from '../middleware/validateTokenHandler.js'
import { registerfun,loginfun } from '../Controllers/usercontrollers.js';
const router = express.Router();



router.post("/register",registerfun);
router.post("/login",loginfun);


export default router;