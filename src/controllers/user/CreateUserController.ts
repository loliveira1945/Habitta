import { Request, Response } from "express";
import { CreateUserService } from '../../services/user/CreateUserService';

class CreateUserController{
  async handle(req: Request, res: Response) {
    // Pega os dados do corpo da requisição
    const { name, email, password } = req.body;
    // Cria uma instância do serviço
    const createUserService = new CreateUserService();
    // Chama o service, que executa as regras de negócio
    const user = await createUserService.execute({
      name,
      email,
      password
    });
    // Retorna a resposta do service para o usuário
    return res.json(user);
  }
}

export { CreateUserController }