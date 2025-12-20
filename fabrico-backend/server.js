import express from "express";
// const mongoose = require('mongoose');
import cors from "cors";
import "dotenv/config";

// App Config
const app = express();
const PORT = process.env.PORT || 4000;

// Middleware
app.use(cors());
app.use(express.json());

// API Endpoints
app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// // Test route
// app.get('/', (req, res) => {
//   res.json({ message: 'MERN server is running!' });
// });

// // MongoDB connection (replace with your MONGO_URI)
// mongoose.connect(process.env.MONGO_URI, {
//     useNewUrlParser: true,
//     useUnifiedTopology: true,
//   })
//   .then(() => console.log('MongoDB connected'))
//   .catch(err => console.log(err));

// app.get(PATH, (req, res) => {
//   res.send(RESPONSE);
// });
