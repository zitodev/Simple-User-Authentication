require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const app = express();

//middleware to parse JSON
app.use(express.json());

//import routes
const userRouters = require("./routes/userRoutes");
app.use("/api/auth", userRouters);

const PORT = process.env.PORT || 5000;

connectDB()
  .then(() => {
    //start server
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error("Failed to connect to MongoDB:", err);
    process.exit(1);
  });
