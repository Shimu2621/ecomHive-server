const express = require("express");
const cors = require("cors");
const connectionToDB = require("./db/dbConnection");
const app = express();
const productRouter = require("./router/productRouter");

const port = 5000;

// Middleware
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json());

connectionToDB();

app.use("/api", productRouter);

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
