import sqlite3 from "sqlite3";
import bcrypt from "bcryptjs";

const db = new sqlite3.Database("./barbearia.db");

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS usuarios (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT,
      email TEXT UNIQUE,
      senha TEXT,
      tipo TEXT DEFAULT 'cliente'
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS servicos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT,
      descricao TEXT,
      preco REAL,
      tempo INTEGER
    )
  `);
  db.get("SELECT count(*) as count FROM servicos", (err, row) => {
    if (row.count === 0) {
      db.run("INSERT INTO servicos (nome, descricao, preco, tempo) VALUES ('Corte Degradê', 'Rápido e na régua', 40.0, 45)");
      db.run("INSERT INTO servicos (nome, descricao, preco, tempo) VALUES ('Barba Lenhador', 'Alinhamento e hidratação', 35.0, 30)");
    }
  });

  db.run(`CREATE TABLE IF NOT EXISTS barbeiros (id INTEGER PRIMARY KEY, nome TEXT, bio TEXT, rating REAL, foto TEXT)`);
  db.get("SELECT count(*) as count FROM barbeiros", (err, row) => {
    if (row.count === 0) {
      db.run("INSERT INTO barbeiros (nome, bio, rating) VALUES ('João Navalha', 'Especialista em clássicos', 4.9)");
      db.run("INSERT INTO barbeiros (nome, bio, rating) VALUES ('Pedro Fade', 'Mestre do degradê', 4.8)");
    }
  });

  db.run(`CREATE TABLE IF NOT EXISTS agendamentos (id INTEGER PRIMARY KEY, servico_id INTEGER, barbeiro_id INTEGER, data TEXT, hora TEXT, nome TEXT, contato TEXT, observacoes TEXT)`);
  db.run(`CREATE TABLE IF NOT EXISTS avaliacoes (id INTEGER PRIMARY KEY, nome TEXT, nota INTEGER, texto TEXT)`);

  const senhaAdmin = bcrypt.hashSync("admin123", 8);
  db.run(
    `INSERT OR IGNORE INTO usuarios (id, nome, email, senha, tipo) VALUES (1, 'Administrador', 'admin@barbearia.com', ?, 'admin')`,
    [senhaAdmin]
  );
});

export { db };