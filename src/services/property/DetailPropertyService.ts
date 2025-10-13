import prismaClient from '../../prisma';

interface DetailRequest {
  property_id: string;
}

class DetailPropertyService {
  async execute({ property_id }: DetailRequest) {

    const property = await prismaClient.property.findUnique({
      where: {
        id: property_id
      },
      include: {
        user: {
          select: {
            name: true,
            email: true
          }
        }
      }
    })

    if (!property) throw new Error("Property not found");

    return property;
  }
}

export { DetailPropertyService }