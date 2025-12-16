import express from "express";
import { db } from "../database.js";
import { verifyToken, isAdmin } from "../middleware/auth.js";

const router = express.Router();

router.get("/", (req, res) => {
  db.all("SELECT * FROM servicos", (err, rows) => {
    if (err) return res.status(500).json({ erro: "Erro ao buscar serviços" });
    res.json(rows);
  });
});

router.post("/", verifyToken, isAdmin, (req, res) => {
  const { nome, descricao, preco, tempo } = req.body;

  if (!nome || !preco) {
    return res.status(400).json({ erro: "Nome e preço são obrigatórios" });
  }

  db.run(
    "INSERT INTO servicos (nome, descricao, preco, tempo) VALUES (?, ?, ?, ?)",
    [nome, descricao, preco, tempo],
    function (err) {
      if (err) return res.status(500).json({ erro: "Erro ao criar serviço" });
      res.json({ mensagem: "Serviço criado com sucesso!", id: this.lastID });
    }
  );
});

router.delete("/:id", verifyToken, isAdmin, (req, res) => {
  const { id } = req.params;
  db.run("DELETE FROM servicos WHERE id = ?", [id], function (err) {
    if (err) return res.status(500).json({ erro: "Erro ao deletar" });
    res.json({ mensagem: "Serviço removido." });
  });
});

export default router;