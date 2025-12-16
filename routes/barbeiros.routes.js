import express from "express";
import { db } from "../database.js";
import { verifyToken, isAdmin } from "../middleware/auth.js";

const router = express.Router();

router.get("/", (req, res) => {
  db.all("SELECT * FROM barbeiros", (err, rows) => {
    if (err) return res.status(500).json({ erro: "Erro ao buscar equipe" });
    res.json(rows);
  });
});

router.post("/", verifyToken, isAdmin, (req, res) => {
  const { nome, bio, rating, foto } = req.body;

  if (!nome) {
    return res.status(400).json({ erro: "Nome é obrigatório" });
  }

  db.run(
    "INSERT INTO barbeiros (nome, bio, rating, foto) VALUES (?, ?, ?, ?)",
    [nome, bio, rating || 5.0, foto || ""],
    function (err) {
      if (err) return res.status(500).json({ erro: "Erro ao cadastrar barbeiro" });
      res.json({ mensagem: "Barbeiro cadastrado!", id: this.lastID });
    }
  );
});

export default router;