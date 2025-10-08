import prismaClient from '../../prisma';

interface IPropertyRequest {
  type: "rent" | "sale";
  purpose: string;
  street: string;
  street_number: string;
  neighborhood: string;
  complement?: string;
  city: string;
  state: string;
  country: string;
  zip_code: string;
  price: number;
  description: string;
  banner: string;
  user_id: string;
}

class CreatePropertyService { 
  async execute({
    type,
    purpose,
    street,
    street_number,
    neighborhood,
    complement,
    city,
    state,
    country,
    zip_code,
    price,
    description,
    banner,
    user_id
  }: IPropertyRequest) {

    const property = await prismaClient.property.create({
      data: {
        type: type,
        purpose: purpose,
        street: street,
        street_number: street_number,
        neighborhood: neighborhood,
        complement: complement ,
        city: city,
        state: state,
        country: country,
        zip_code: zip_code,
        price: price,
        description: description,
        banner: banner,
        status: true,
        // Conecta esta propriedade a um usuário existente pelo ID
        // Necessário para respeitar a relação User ↔ Property do Prisma
        user: { connect: { id: user_id } }
      }
    })
    return property;
  }
}

export { CreatePropertyService }