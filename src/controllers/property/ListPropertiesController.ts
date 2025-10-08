import { Request, Response } from "express";
import { ListPropertiesService } from "../../services/property/ListPropertiesService";

class ListPropertiesController {
  async handle(req: Request, res: Response) {
    const listByStatus = new ListPropertiesService();
    const properties = await listByStatus.execute();

    return res.json(properties);
  }
}

export { ListPropertiesController }