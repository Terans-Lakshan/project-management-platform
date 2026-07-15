import { z } from "zod";
import { Role } from "@prisma/client";


export const registerSchema = z.object({

    name: z.string(),

    email: z.string().email(),

    password: z.string().min(6),

    role: z.nativeEnum(Role)

});