import prismaClient from '../../prisma';

interface IListRequest {
  status?: boolean;
  type?: string;
  location?: string;
  purpose?: string;
}

class ListPropertiesService {
  async execute({ status = true, type, location, purpose }: IListRequest = {}) { // = {} como default, pois como padrão envia true
    // Objeto que vai acumular todos os filtros para a query do Prisma.
    // Começa com 'status', que é obrigatório (true por padrão).
    const filters: any = { status };

    // Se o filtro 'type'/'purpose' veio e não for "all" (significa que o usuário quer um tipo específico),
    // adiciona ao filtro. Isso garante que se o usuário escolher "all", não filtramos por tipo.
    if (type && type !== "all") filters.type = type;
    if (purpose && purpose !== "all") filters.purpose = purpose;

    // Se o usuário digitou algum valor em 'location', vamos filtrar.
    // Usamos 'OR' para que qualquer um dos campos city, state ou country possa conter a string.
    if (location && location.trim() !== "") {
      filters.OR = [ // OR para verificar os 3 campos abaixo
        { city: { contains: location, mode: "insensitive" } }, // insensitive ignora maiúscula/minúscula (case-insensitive)
        { state: { contains: location, mode: "insensitive" } },
        { country: { contains: location, mode: "insensitive" } },
      ];
    }

    const properties = await prismaClient.property.findMany({
      where: filters,
      orderBy: { created_at: "desc" },
    })
    return properties;
  }
}

export { ListPropertiesService }