import type { Response } from 'express';

type TResponseData<T> = {
   statusCode: number;
   message: string;
   success: boolean;
   data?: T;
   error?: any;
};

export const sendResponse = <T>(res: Response, data: TResponseData<T>) => {
   return res.status(data.statusCode).json({
      message: data.message,
      success: data.success,
      data: data.data,
      error: data.error,
   });
};
