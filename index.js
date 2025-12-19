const express = require("express");
const cookieParser = require("cookie-parser");
const connectDB = require("./connection/connect");

const app = express();
app.use(express.json());
app.use(cookieParser());

const adminRoutes = require("./Routes/AdminRoutes");
const userRoutes = require("./Routes/UserRoutes");
const bookRoutes = require("./Routes/BookRoutes");

app.use("/admin", adminRoutes);
app.use("/users", userRoutes);
app.use("/books", bookRoutes);

connectDB().then(() => {
  app.listen(5555, () => {
    console.log("Server running on port 5555");
  });
});
