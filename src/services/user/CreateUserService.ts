import prismaClient from '../../prisma';
import { hash } from 'bcryptjs';

interface IUserCreate {
  name: string;
  email: string;
  password: string;
}

class CreateUserService{
  async execute({ name, email, password }: IUserCreate) {
    // Validar se o email foi enviado
    if(!email) throw new Error("Email incorrect");
    // Verificar se o email já existe no banco
    const userAlreadyExists = await prismaClient.user.findFirst({
      where: {
        email: email
      }
    });

    if(userAlreadyExists) throw new Error("User already exists");

    // Criptografa a senha
    const passwordHash = await hash(password, 8);

    const user = await prismaClient.user.create({
      data: {
        name: name,
        email: email,
        password: passwordHash
      },
      select: { // Não retorna a senha para não vazar
        id: true,
        name: true,
        email: true
      }
    });
    return user;
  }
}

export { CreateUserService }