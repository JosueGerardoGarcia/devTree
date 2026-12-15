import type { Response } from 'express'

export const handleError = (message: string, status: number, res: Response) => {
    const error = new Error(message);
    return res.status(status).json({ message: error.message });
}