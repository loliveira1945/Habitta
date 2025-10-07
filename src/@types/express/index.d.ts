// Dentro do Express
declare namespace Express {
  // Temos a interface Request
  export interface Request { 
    user_id: string,        // Adicionamos essa variável a mais
    file?: Multer.File;     // para upload único
    files?: Multer.File[];  // para uploads múltiplos, se precisar
  }
}