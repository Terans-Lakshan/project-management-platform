import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";


export interface AuthRequest extends Request {
    user?: {
        id: number;
        role: string;
    };
}


export const authenticate = (
    req: AuthRequest,
    res: Response,
    next: NextFunction
) => {

    try {

        const authHeader = req.headers.authorization;


        if (!authHeader) {
            return res.status(401).json({
                message: "No token provided"
            });
        }


        const token = authHeader.split(" ")[1];


        if (!token) {
            return res.status(401).json({
                message: "Invalid token"
            });
        }


        const secret = process.env.JWT_SECRET;


        if (!secret) {
            return res.status(500).json({
                message: "JWT_SECRET is missing"
            });
        }


        const decoded = jwt.verify(
            token,
            secret
        ) as unknown as {
            id:number;
            role:string;
        };


        req.user = decoded;


        next();


    } catch(error) {

        return res.status(401).json({
            message:"Invalid token"
        });

    }

};