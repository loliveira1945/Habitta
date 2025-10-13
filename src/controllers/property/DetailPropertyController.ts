import { Request, Response } from "express";
import { DetailPropertyService } from "../../services/property/DetailPropertyService";

class DetailPropertyController {
  async handle(req: Request, res: Response) {
    const { id } = req.params;

    const detailPropertyService = new DetailPropertyService();
    const property = await detailPropertyService.execute({
      property_id: id
    })

    return res.json(property);
  }
}


export { DetailPropertyController }