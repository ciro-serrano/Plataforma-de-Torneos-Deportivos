import { getSessions } from "../controllers/sessions.controller.js";

import { Router } from "express";

const router = Router();

router.get("/", getSessions);

export default router;
