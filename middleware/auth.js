import jwt from "jsonwebtoken";

export const verifyToken = (req, res, next) => {
  const token = req.headers["authorization"];
  if (!token) return res.status(403).json({ erro: "Token necessário" });

  const bearer = token.split(" ");
  const tokenVal = bearer[1];

  jwt.verify(tokenVal, "segredo-super-secreto", (err, decoded) => {
    if (err) return res.status(500).json({ erro: "Token inválido" });
    req.userId = decoded.id;
    req.userType = decoded.tipo;
    next();
  });
};

export const isAdmin = (req, res, next) => {
  if (req.userType !== "admin") {
    return res.status(403).json({ erro: "Acesso negado. Apenas administradores." });
  }
  next();
};