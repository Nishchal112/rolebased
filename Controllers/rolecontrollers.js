import express from 'express'

const router=express.Router()


router.route('/admin').get((req,res)=>{

    res.json({message:'this is admin'});
})

router.route('/manager').get((req,res)=>{

    res.json({message:'this is manager'});
})
router.route('/user').get((req,res)=>{

    res.json({message:'this is user'});
})


export default router;