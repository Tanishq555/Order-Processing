// Response

import { Response } from 'express';

export const successResponse = (res: Response, data: any) => {
  res.status(200).json({ data });
};
