const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 3000;

// Ruta principal
app.get("/", (req, res) => {
  res.send("Servidor backend funcionando 🚀");
});

// Ruta login
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  console.log("Login recibido:", email);

  res.json({
    success: true,
    message: "Login exitoso",
    user: email
  });
});

// Ruta registro
app.post("/register", (req, res) => {
  const { name, email, password } = req.body;

  console.log("Usuario registrado:", name);

  res.json({
    success: true,
    message: "Usuario registrado correctamente"
  });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});