import express from "express";
const app = express();
app.use(express.json());
import userRoutes from "./routes/UserRoutes.js";
app.use("/api/users", userRoutes);

app.get("/", (req, res) => {
  res.send("Bienvenue sur l’API MyDigitalSchool!");
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));