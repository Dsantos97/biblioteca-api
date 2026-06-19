const Livro = require("../models/Livro");

// Criar livro
exports.criarLivro = async (req, res) => {
  try {
    const livro = await Livro.create(req.body);
    res.status(201).json(livro);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};

// Listar livros
exports.listarLivros = async (req, res) => {
  try {
    const livros = await Livro.find();
    res.json(livros);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};

// Buscar por ID
exports.buscarLivro = async (req, res) => {
  try {
    const livro = await Livro.findById(req.params.id);

    if (!livro) {
      return res.status(404).json({
        mensagem: "Livro não encontrado",
      });
    }

    res.json(livro);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};

// Atualizar
exports.atualizarLivro = async (req, res) => {
  try {
    const livro = await Livro.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!livro) {
      return res.status(404).json({
        mensagem: "Livro não encontrado",
      });
    }

    res.json(livro);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};

// Deletar
exports.deletarLivro = async (req, res) => {
  try {
    const livro = await Livro.findByIdAndDelete(req.params.id);

    if (!livro) {
      return res.status(404).json({
        mensagem: "Livro não encontrado",
      });
    }

    res.json({
      mensagem: "Livro removido com sucesso",
    });
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};