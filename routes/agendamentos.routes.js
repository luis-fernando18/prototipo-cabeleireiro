import express from "express";
import { db } from "../database.js";
import { verifyToken, isAdmin } from "../middleware/auth.js";

const router = express.Router();

router.get("/availability", (req, res) => {
  const { data, barbeiro } = req.query;
  const horariosPossiveis = ["09:00", "10:00", "11:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00"];

  db.all("SELECT hora FROM agendamentos WHERE data = ? AND barbeiro_id = ?", [data, barbeiro], (err, rows) => {
    if (err) return res.status(500).json([]);
    const ocupados = rows.map(r => r.hora);
    const livres = horariosPossiveis.filter(h => !ocupados.includes(h));
    res.json({ horarios: livres });
  });
});

router.post("/", verifyToken, (req, res) => {
  const { servico_id, barbeiro_id, data, hora, nome, contato, observacoes } = req.body;
  
  db.get("SELECT id FROM agendamentos WHERE data = ? AND hora = ? AND barbeiro_id = ?", [data, hora, barbeiro_id], (err, row) => {
    if (row) return res.status(400).json({ erro: "Horário acabou de ser ocupado!" });

    db.run(`INSERT INTO agendamentos (servico_id, barbeiro_id, data, hora, nome, contato, observacoes) VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [servico_id, barbeiro_id, data, hora, nome, contato, observacoes],
      (err) => {
        if (err) return res.status(500).json({ erro: "Erro no banco" });
        res.json({ mensagem: "Agendado com sucesso!" });
      }
    );
  });
});

router.get("/", verifyToken, isAdmin, (req, res) => {
  const query = `
    SELECT a.*, s.nome as servico_nome, b.nome as barbeiro_nome 
    FROM agendamentos a
    JOIN servicos s ON a.servico_id = s.id
    JOIN barbeiros b ON a.barbeiro_id = b.id
    ORDER BY data DESC
  `;
  db.all(query, [], (err, rows) => res.json(rows));
});

export default router;