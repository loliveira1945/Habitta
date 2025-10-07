import { Request, Response, NextFunction } from "express";
import { verify } from "jsonwebtoken";

interface Payload {
  sub: string
}

export function isAuthenticated(req: Request, res: Response, next: NextFunction) {
  // Recebe o token JWT enviado no header Authorization da requisição
  const authToken = req.headers.authorization;
  // Caso o header Authorization não seja enviado, retorna 401 (Unauthorized)
  if(!authToken) return res.status(401).end();
  
  // O header vem no formato: "Bearer <token>"
  // Fazemos o split e pegamos apenas o token (ignorando a palavra "Bearer")
  const [, token] = authToken.split(" ");

  try{
    // Valida o token usando a JWT_SECRET_KEY e retorna o payload decodificado (sub = id do usuário)
    const { sub } = verify(
      token,
      process.env.JWT_SECRET_KEY
    ) as Payload;

    // Adiciona o ID do usuário (sub) ao objeto req, tornando-o acessível nos próximos middlewares/controllers
    req.user_id = sub;

  }catch(err){
    // Se o token for inválido ou expirado, retorna 401 (Unauthorized)
    return res.status(401).end();
  }

  return next();
}