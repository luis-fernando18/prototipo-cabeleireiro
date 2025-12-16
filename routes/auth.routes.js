import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { db } from "../database.js";

const router = express.Router();

router.post("/register", (req, res) => {
  const { nome, email, senha } = req.body;
  const hash = bcrypt.hashSync(senha, 8);
  db.run("INSERT INTO usuarios (nome, email, senha, tipo) VALUES (?, ?, ?, 'cliente')", 
    [nome, email, hash], 
    (err) => {
      if (err) return res.status(400).json({ erro: "Email já cadastrado." });
      res.json({ mensagem: "Cadastro realizado!" });
    }
  );
});

router.post("/login", (req, res) => {
  const { email, senha } = req.body;
  db.get("SELECT * FROM usuarios WHERE email = ?", [email], (err, user) => {
    if (!user || !bcrypt.compareSync(senha, user.senha)) 
      return res.status(401).json({ erro: "Email ou senha incorretos." });

    const token = jwt.sign({ id: user.id, tipo: user.tipo }, "segredo-super-secreto", { expiresIn: 86400 });
    res.json({ token, tipo: user.tipo, nome: user.nome });
  });
});

export default router;