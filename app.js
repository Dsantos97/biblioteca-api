const express = require("express");
const dotenv = require("dotenv");
const conectarDB = require("./config/db");
const livroRoutes = require("./routes/livroRoutes");

dotenv.config();

const app = express();

conectarDB();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    mensagem: "Biblioteca API funcionando!",
  });
});

app.use("/livros", livroRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});

