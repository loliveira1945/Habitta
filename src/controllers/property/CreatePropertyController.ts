import { Request, Response } from "express";
import { CreatePropertyService } from '../../services/property/CreatePropertyService';
import { UploadedFile } from 'express-fileupload';
import { v2 as cloudinary, UploadApiResponse } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_NAME,
  api_key: process.env.CLOUDINARY_KEY,
  api_secret: process.env.CLOUDINARY_SECRET
});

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

    // Verifica se a imagem foi enviada
    if (!req.files || Object.keys(req.files).length === 0) {
      throw new Error("Image not sent");
    }

    // Pega a imagem enviada
    const file: UploadedFile = req.files["banner"] as UploadedFile;

    // Envia para o Cloudinary
    const resultFile: UploadApiResponse = await new Promise((resolve, reject) => {
      cloudinary.uploader.upload_stream({ folder: "Habitta" }, function (error, result) {
        if (error) return reject(error);
        resolve(result as UploadApiResponse);
      }).end(file.data);
    });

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
      price: Number(price),
      description,
      banner: resultFile.secure_url,
      user_id
    });

    return res.json(property);
  }
}

export { CreatePropertyController }