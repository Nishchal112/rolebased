import mongoose from 'mongoose'



const DB = 'mongodb://localhost:27017/ns';

const connectdb =async ()=>{ mongoose
  .connect(DB, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then((con) => {
    console.log(con.connection);
    console.log('MongoDB connected successfully')

  })
  .catch((err) => console.error('MongoDB connection error:', err));

}


export default connectdb;