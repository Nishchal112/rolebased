import express from 'express'
import userroutes from './Routes/userroutes.js'
import roleroutes from './Routes/roleroutes.js'
import connectdb from './config/connectDB.js'
import readingRoutes from './Routes/readingRoutes.js'
import cors from 'cors';
const port=5005
const app=express()
app.use(express.json())
app.use(cors())
//routes
connectdb();

app.use('/api/user',userroutes);
// app.use('/api/role',roleroutes);
app.use("/api/readings", readingRoutes);


app.listen(port,()=>{

  console.log('here is server http://localhost:5005');

})