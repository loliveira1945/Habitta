import prismaClient from '../../prisma';
import { compare } from 'bcryptjs';
import { sign } from 'jsonwebtoken';

interface IUserAuth {
  email: string;
  password: string;
}

class AuthUserService{
  async execute({ email, password }: IUserAuth) {
    // Confere se E-mail enviado na requisição existe no banco, retorna o primeiro que achar
    const user = await prismaClient.user.findFirst({
      where: {
        email: email
      }
    });

    // Pelo e-mail (acima) confere se existe/não
    if(!user) throw new Error("User/password incorrect");

    // Descriptografa a senha do usuário, com o e-mail validado acima
    // comparando com a que foi passada na requisição
    const passwordAuth = await compare(password, user.password);
    if(!passwordAuth) throw new Error("User/password incorrect")

    const token = sign ( // Função que gera um JWT
      { // Com o payload (dados que escolhi incluir)
        name: user.name,
        email: user.email
      },
      process.env.JWT_SECRET_KEY, // Com uma chave secreta
      { // Items adicionais, como o ID do usuário e o expiresIn, definindo o tempo de expiração
        subject: user.id,
        expiresIn: '30d'
      }
    );

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      token: token
    };
  }
}

export { AuthUserService }