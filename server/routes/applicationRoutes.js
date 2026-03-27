import express from 'express';
import multer from 'multer';
import { applyForJob, getMyApplications } from '../controllers/applicationController.js';
import { protect, candidateOnly } from '../middleware/authMiddleware.js';

const upload = multer({ dest: 'uploads/' });
const router = express.Router();

router.route('/')
  .post(protect, candidateOnly, upload.single('resume'), applyForJob);

router.route('/me')
  .get(protect, candidateOnly, getMyApplications);

export default router;
