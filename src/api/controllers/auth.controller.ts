import type { Request, Response } from 'express';
import authService from '../services/auth.service';
import { sendResponse } from '../../utils/sendResponse';

export const signUp = async (req: Request, res: Response) => {
   const { email, password } = req.body;
   const user = await authService.validateUser(email, password);

   console.log(user);

   if (!user) {
      sendResponse(res, {
         message: 'Failed to create user',
         success: false,
         statusCode: 400,
         error: user,
      });
   }

   sendResponse(res, {
      message: 'user created successfully',
      statusCode: 201,
      success: true,
      data: user,
   });
};

export const login = async (req: Request, res: Response) => {
   const user = await authService.createUser(req.body);
   console.log(user);

   if (!user) {
      sendResponse(res, {
         message: 'Invalid user',
         success: false,
         statusCode: 401,
         error: user,
      });
   }

   

   sendResponse(res, {
      message: 'Signin successfully',
      statusCode: 201,
      success: true,
      data: user,
   });
};
