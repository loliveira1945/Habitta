import prismaClient from '../../prisma';

interface IListRequest {
  status?: boolean;
}

class ListPropertiesService {
  async execute({ status = true }: IListRequest = {}) { // = {} como default, pois como padrão envia true
    const properties = await prismaClient.property.findMany({
      where: {
        status
      }
    })
    return properties;
  }
}

export { ListPropertiesService }