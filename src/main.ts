import express from "express";
import { UserController } from "./interfaces/http/user.controller";

const app = express();
app.use(express.json());

// routes
app.get("/users/:id", UserController.getUser);
app.post("/users", UserController.createUser);

// start server
const PORT = 3000;

app.listen(PORT, () => {
  console.log(`HTTP Server running on port ${PORT}`);
});