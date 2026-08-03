import dotenv from 'dotenv';
dotenv.config({ path: "../Backend/.env" });
connectDB();

import connectDB from './src/database/db.js';
import app from './src/app.js'




app.listen(process.env.PORT, ()=>{
  console.log(`Server running on port ${process.env.PORT}`);
})
