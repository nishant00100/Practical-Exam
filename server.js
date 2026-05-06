const express = require('express');
const mongoose = require('mongoose');

const courseRouter = require('./routes/course.routes');

const app = express();
const port = 3000;

const connectDB = async () => {
  try {
    const conn = await mongoose.connect("mongodb+srv://chauhanjaat942_db_user:cpemeJDrBCa7pztE@question8.mxkpbjw.mongodb.net/");

    console.log("MongoDB Connected");
  } catch (error) {
    console.error("Database connection failed");
  }
};

connectDB();

app.use(express.urlencoded({ extended: false }));

app.use('/courses', courseRouter);


app.listen(port, ()=>{
    console.log(`Server started at http://localhost:${port}`);
})