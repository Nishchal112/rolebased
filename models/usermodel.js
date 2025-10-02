import mongoose from 'mongoose'

const userschema= new mongoose.Schema({
  
    name:{
        type:String,
        required:true,
    },
      password:{
        type:String,
        required:true,
    },
      role:{
        type:String,
        required:true,
        enum:["admin","manager","user"]
    },


})


const UserModel = mongoose.model('User', userschema);
export default UserModel;


// import mongoose from 'mongoose'

// const userschema= new mongoose.Schema({
//     name:{ type:String, required:true },
//     password:{ type:String, required:true },
//     role:{ type:String, required:true },
// })

// const user=mongoose.model('userschema',userschema)
// export default user;
