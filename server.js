const express = require("express");
const app = express();
const PORT = 3000;
const cors = require("cors");
const studentRoute = require("./routes/student.route");
const authRoute = require("./routes/auth.route");

app.use(express.json());

const corsOption = {
  origin: ["http://localhost:3001"],
};

require("dotenv").config();

app.use("/service/student", cors(corsOption), studentRoute);
app.use("/service/auth", cors(corsOption), authRoute);

app.get("/", (req, res) => {
  res.send({
    message: "server is running",
  });
});

app.listen(PORT, () => console.log(`SERVER RUNNING ${PORT}`));
