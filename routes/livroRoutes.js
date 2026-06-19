const express = require("express");
const router = express.Router();

const {
  criarLivro,
  listarLivros,
  buscarLivro,
  atualizarLivro,
  deletarLivro,
} = require("../controllers/livroController");

router.post("/", criarLivro);
router.get("/", listarLivros);
router.get("/:id", buscarLivro);
router.put("/:id", atualizarLivro);
router.delete("/:id", deletarLivro);

module.exports = router;
