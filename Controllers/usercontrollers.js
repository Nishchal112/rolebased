// import express from 'express'
// import asynchandler from 'express-async-handler'
// import UserModel  from '../models/usermodel.js'
// import jwt from 'jsonwebtoken'

// const registerfun= asynchandler(async(req,res)=>{
//      const {name , password, role}=req.body
//      if(!name || !password){
//         console.log('name and pass required');
//         res.status(400).json(

// {message:'name and pass is required please fill that'}
//         )
//      }
//      else{
//      const newUser = new UserModel({ name, password,role });
//   await newUser.save();

//   console.log('user added');
//   res.status(201).json({ name: newUser.name, role: newUser.role });
//         res.send('user added successfully');
//      }


// })



// const loginfun= asynchandler(async(req,res)=>{
//     const {name , password}=req.body

//     const user=  await UserModel.findOne({name})

//     if(user){

//         if(user.password!=password){
//             console.log('password in incorrect')
//             res.json({message:"password is incorrect"})
//         }
//         else{
//             const token =jwt.sign(  { user: { id: user._id, name: user.name, role: user.role } },"secret",{expiresIn:'15m'});
//             console.log('pass matched');
//   res.json({ message: 'success auth check', token });  

//         }
//     }



// })


// export { registerfun, loginfun };import express from 'express';
import asynchandler from 'express-async-handler';
import UserModel  from '../models/usermodel.js';
import jwt from 'jsonwebtoken';

const registerfun = asynchandler(async (req, res) => {
    const { name, password, role } = req.body;
    if (!name || !password) {
        return res.status(400).json({ message: 'Name and password are required' });
    }

    const existingUser = await UserModel.findOne({ name });
    if (existingUser) {
        return res.status(400).json({ message: 'User already exists' });
    }

    const newUser = new UserModel({ name, password, role });
    await newUser.save();

    console.log('user added');
    res.status(201).json({ message: 'User added successfully', name: newUser.name, role: newUser.role });
});

const loginfun = asynchandler(async (req, res) => {
    const { name, password } = req.body;

    const user = await UserModel.findOne({ name });
    if (!user) {
        return res.status(404).json({ message: 'User not found' });
    }

    if (user.password != password) {
        console.log('password is incorrect');
        return res.status(400).json({ message: "Password is incorrect" });
    }

    const token = jwt.sign(
        { user: { id: user._id, name: user.name, role: user.role } },
        "secret",
        { expiresIn: '15m' }
    );
    console.log('pass matched');
    res.json({ message: 'success auth check', token });
});

export { registerfun, loginfun };

