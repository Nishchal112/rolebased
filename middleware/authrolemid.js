const auth= (...accessedroles)=>{

  return (req,res,next)=>{

     if(!accessedroles.includes(req.user.role)){
       return res.json({message:` not authorized for ${req.user.role}`});
     }
   next()
  }

}
export default auth;