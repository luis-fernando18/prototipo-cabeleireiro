import express from "express";
import cors from "cors";
import "./database.js";

import authRoutes from "./routes/auth.routes.js";
import agendamentosRoutes from "./routes/agendamentos.routes.js";
import servicosRoutes from "./routes/servicos.routes.js"; 
import barbeirosRoutes from "./routes/barbeiros.routes.js";
import avaliacoesRoutes from "./routes/avaliacoes.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use(express.static("public"));

app.use("/api/auth", authRoutes);
app.use("/api/agendamentos", agendamentosRoutes);
app.use("/api/servicos", servicosRoutes);
app.use("/api/barbeiros", barbeirosRoutes);
app.use("/api/avaliacoes", avaliacoesRoutes);

app.listen(3000, () => {
  console.log("🚀 Servidor rodando em http://localhost:3000");
});