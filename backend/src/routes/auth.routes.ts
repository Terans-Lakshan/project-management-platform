import { Router } from "express";

import {
  register,
  login
} from "../controllers/auth.controller.js";

import { authenticate,type AuthRequest} from "../middleware/auth.middleware.js";
import { authorize } from "../middleware/role.middleware.js";


const router = Router();


// Public routes
router.post("/register", register);

router.post("/login", login);


// Protected route
router.get(
    "/profile",
    authenticate,
    (req: AuthRequest, res) => {
        res.json({
            message: "Protected route",
            user: req.user
        });
    }
);

// Administrator test route
router.get(
    "/admin-test",
    authenticate,
    authorize("ADMINISTRATOR"),
    (req, res) => {
        res.json({
            message: "Administrator access granted"
        });
    }
);


// IMPORTANT
export default router;