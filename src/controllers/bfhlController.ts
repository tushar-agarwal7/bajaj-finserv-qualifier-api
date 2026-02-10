import { Request, Response, NextFunction } from 'express';
import { getFibonacciSeries, filterPrimes, calculateLCM, calculateHCF } from '../utils/mathUtils';
import { getAIResponse } from '../services/aiService';
import { env } from '../config/env';

export const bfhlController = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { fibonacci, prime, lcm, hcf, AI } = req.body;
        let data: any;

        if (fibonacci !== undefined) {
            data = getFibonacciSeries(fibonacci);
        } else if (prime !== undefined) {
            data = filterPrimes(prime);
        } else if (lcm !== undefined) {
            data = calculateLCM(lcm);
        } else if (hcf !== undefined) {
            data = calculateHCF(hcf);
        } else if (AI !== undefined) {
            data = await getAIResponse(AI);
        } else {
            throw new Error('Invalid input');
        }

        res.status(200).json({
            is_success: true,
            official_email: env.EMAIL,
            data: data,
        });
    } catch (error) {
        next(error);
    }
};
