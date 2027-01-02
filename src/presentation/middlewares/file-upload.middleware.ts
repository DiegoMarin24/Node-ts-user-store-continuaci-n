import { NextFunction, Request, Response } from "express";


export class FileUploadMiddleware {

   static containFiles(req: Request, res: Response, next: NextFunction) {

  const file = req.files?.file;

  if ( !file ) {
    return res.status(400).json({ error: 'No se recibió un archivo en el campo "file"' });
  }

  req.body.files = Array.isArray( file ) ? file : [ file ];

  next();
}
}