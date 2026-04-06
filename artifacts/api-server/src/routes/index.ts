import { Router, type IRouter } from "express";
import healthRouter from "./health";
import dashboardRouter from "./dashboard";
import voiceRouter from "./voice";
import mandiRouter from "./mandi";
import scannerRouter from "./scanner";
import udhaarRouter from "./udhaar";

const router: IRouter = Router();

router.use(healthRouter);
router.use(dashboardRouter);
router.use(voiceRouter);
router.use(mandiRouter);
router.use(scannerRouter);
router.use(udhaarRouter);

export default router;
