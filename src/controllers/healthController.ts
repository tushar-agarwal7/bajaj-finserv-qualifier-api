import { Request, Response } from 'express';
import { env } from '../config/env';

export const healthController = (req: Request, res: Response) => {
    res.status(200).json({
        is_success: true,
        official_email: env.EMAIL,
    });
};
