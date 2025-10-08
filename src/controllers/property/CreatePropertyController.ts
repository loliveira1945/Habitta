import { Request, Response } from "express";
import { CreatePropertyService } from '../../services/property/CreatePropertyService';

class CreatePropertyController{
  async handle(req: Request, res: Response) {
    const { 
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
    } = req.body;
    const createPropertyService = new CreatePropertyService();

    const property = await createPropertyService.execute({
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
    });

    return res.json(property);
  }
}

export { CreatePropertyController }