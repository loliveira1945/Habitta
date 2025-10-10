import { Request, Response } from "express";
import { ListPropertiesService } from "../../services/property/ListPropertiesService";

class ListPropertiesController {
  async handle(req: Request, res: Response) {
    const { type, location, purpose } = req.query;

    const listByStatus = new ListPropertiesService();
    const properties = await listByStatus.execute({
      type: type as string,
      location: location as string,
      purpose: purpose as string,
    });

    return res.json(properties);
  }
}

export { ListPropertiesController }