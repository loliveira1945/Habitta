import prismaClient from '../../prisma';

class DetailUserService{
  async execute(user_id: string) {
    // 1. Verificar se o id existe no banco (id === user_id)
    const user = await prismaClient.user.findFirst({
      where: {
        id: user_id,
      },
      select: {
        id: true,
        name: true,
        email: true
      }
    })

    return user;
  }
}

export { DetailUserService }