import type { Request, Response, NextFunction } from 'express';
import { z, ZodError } from 'zod';

export const registerSchema = z.object({
  email: z.email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters long'),
});

export const loginSchema = z.object({
  email: z.email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

/* MOVED TO MIDDLEWARE */
// export const validate = (schema: z.ZodSchema) => {
//   return (req: Request, res: Response, next: NextFunction) => {
//     try {
//       schema.parse(req.body);
//       next();
//     } catch (error) {
//       if (error instanceof ZodError) {
//         res.status(400).json({
//           error: 'Validation failed',
//           details: error.errors.map((e) => ({
//             field: e.path.join('.'),
//             message: e.message,
//           })),
//         });
//       } else {
//         next(error);
//       }
//     }
//   };
// };