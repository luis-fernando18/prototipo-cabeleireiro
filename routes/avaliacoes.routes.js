import express from "express";
import { db } from "../database.js";
import { verifyToken } from "../middleware/auth.js";

const router = express.Router();

router.get("/", (req, res) => {
  db.all("SELECT * FROM avaliacoes ORDER BY id DESC LIMIT 10", (err, rows) => {
    if (err) return res.status(500).json({ erro: "Erro ao buscar avaliações" });
    res.json(rows);
  });
});

router.post("/", verifyToken, (req, res) => {
  const { nome, nota, texto } = req.body;

  if (!nota || !texto) {
    return res.status(400).json({ erro: "Nota e texto são obrigatórios" });
  }

  db.run(
    "INSERT INTO avaliacoes (nome, nota, texto) VALUES (?, ?, ?)",
    [nome, nota, texto],
    function (err) {
      if (err) return res.status(500).json({ erro: "Erro ao salvar avaliação" });
      res.json({ mensagem: "Obrigado pela avaliação!", id: this.lastID });
    }
  );
});

export default router;