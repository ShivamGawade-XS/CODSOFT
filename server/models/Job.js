import mongoose from 'mongoose';

const jobSchema = mongoose.Schema({
  employer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  requirements: { type: String, required: true },
  location: { type: String, required: true },
  salary: { type: String },
  type: { type: String, enum: ['Full-time', 'Part-time', 'Contract', 'Freelance'], default: 'Full-time' },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

const Job = mongoose.model('Job', jobSchema);
export default Job;
