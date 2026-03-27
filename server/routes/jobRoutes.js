import express from 'express';
import { getMyJobs, createJob, getJobApplicants, getAllJobs, getJobById, deleteJob } from '../controllers/jobController.js';
import { protect, employerOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(getAllJobs)
  .post(protect, employerOnly, createJob);
  
router.route('/employer/me')
  .get(protect, employerOnly, getMyJobs);

router.route('/:id')
  .get(getJobById)
  .delete(protect, employerOnly, deleteJob);

router.route('/:id/applicants')
  .get(protect, employerOnly, getJobApplicants);

export default router;
