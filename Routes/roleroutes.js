import express from 'express'
import validateToken from '../middleware/validateTokenHandler.js'
import auth from '../middleware/authrolemid.js'
const router=express.Router()


router.get('/admin',validateToken,auth('admin'),(req,res)=>{

    res.json({message:'this is admin'});
})

router.get('/manager',validateToken,auth('admin','manager'),(req,res)=>{

    res.json({message:'this is manager'});
})

router.get('/user',validateToken,auth('admin','manager','user'),(req,res)=>{

    res.json({message:'this is user'});
})


export default router;