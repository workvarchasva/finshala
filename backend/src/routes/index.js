import { Router } from "express";
import adminRouter from "./admin.routes.js";
import authRouter from "./auth.routes.js";
import blogRouter from "./blog.routes.js";
import enquiryRouter from "./enquiry.routes.js";
import testimonialRouter from "./testimonial.routes.js";
import videoTestimonialRouter from "./video-testimonial.routes.js";
import healthRouter from "./health.routes.js";

const router = Router();

router.use("/health", healthRouter);
router.use("/auth", authRouter);
router.use("/admin", adminRouter);
router.use("/enquiries", enquiryRouter);
router.use("/blogs", blogRouter);
router.use("/testimonials", testimonialRouter);
router.use("/video-testimonials", videoTestimonialRouter);

export default router;
