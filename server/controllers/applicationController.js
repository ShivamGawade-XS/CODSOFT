import Application from '../models/Application.js';
import Job from '../models/Job.js';
import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  streamTransport: true,
  newline: 'windows'
});

// Apply for a job
export const applyForJob = async (req, res) => {
  const { jobId, coverLetter } = req.body;
  const resumeUrl = req.file ? req.file.path : null;

  if (!jobId || !resumeUrl) {
    return res.status(400).json({ message: 'Please provide job ID and resume file' });
  }

  try {
    const job = await Job.findById(jobId).populate('employer');
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    const applicationExists = await Application.findOne({
      candidate: req.user._id,
      job: jobId
    });

    if (applicationExists) {
      return res.status(400).json({ message: 'You have already applied for this job' });
    }

    const application = new Application({
      candidate: req.user._id,
      job: jobId,
      resumeUrl,
      coverLetter
    });

    const createdApplication = await application.save();

    try {
      await transporter.sendMail({
        from: '"elevateJob" <noreply@elevatejob.com>',
        to: req.user.email,
        subject: `Application Received: ${job.title}`,
        text: `Hello ${req.user.name},\n\nYour application for ${job.title} at ${job.employer?.companyName} has been received successfully!\n\nBest,\nelevateJob Team`
      });
      console.log('Notification email dispatched to:', req.user.email);
    } catch (emailError) {
      console.error('Email failed to send:', emailError);
    }

    res.status(201).json(createdApplication);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get current candidate's applications
export const getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({ candidate: req.user._id })
      .populate({
        path: 'job',
        populate: {
          path: 'employer',
          select: 'companyName name'
        }
      })
      .sort({ createdAt: -1 });
    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
