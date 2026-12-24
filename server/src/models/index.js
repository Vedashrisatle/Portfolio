import mongoose from 'mongoose';

const { Schema, model, models } = mongoose;
const base = { timestamps: true, strict: true };

const Admin = models.Admin || model('Admin', new Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash: { type: String, required: true },
  lastLoginAt: Date
}, base));

const Project = models.Project || model('Project', new Schema({
  title: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true },
  description: { type: String, required: true },
  technologies: [String],
  category: { type: String, default: 'Full Stack' },
  image: { url: String, publicId: String },
  githubUrl: String,
  liveUrl: String,
  status: { type: String, enum: ['Completed', 'In Progress', 'Coming Soon'], default: 'Completed' },
  featured: { type: Boolean, default: false },
  order: { type: Number, default: 0 }
}, base));

const Certification = models.Certification || model('Certification', new Schema({
  title: { type: String, required: true },
  issuer: String,
  issueDate: String,
  credentialId: String,
  verificationUrl: String,
  file: { url: String, publicId: String, resourceType: String }
}, base));

const Skill = models.Skill || model('Skill', new Schema({
  name: { type: String, required: true },
  category: { type: String, required: true },
  icon: String,
  proficiency: { type: Number, min: 0, max: 100, default: 75 },
  order: { type: Number, default: 0 }
}, base));

const Experience = models.Experience || model('Experience', new Schema({
  role: { type: String, required: true },
  organization: String,
  location: String,
  startDate: String,
  endDate: String,
  description: String,
  type: { type: String, default: 'Internship' },
  order: { type: Number, default: 0 }
}, base));

const Achievement = models.Achievement || model('Achievement', new Schema({
  title: { type: String, required: true },
  organization: String,
  date: String,
  description: String,
  credentialUrl: String,
  order: { type: Number, default: 0 }
}, base));

const Education = models.Education || model('Education', new Schema({
  degree: { type: String, required: true },
  institution: String,
  location: String,
  startDate: String,
  endDate: String,
  grade: String,
  description: String,
  order: { type: Number, default: 0 }
}, base));

const Message = models.Message || model('Message', new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  subject: { type: String, required: true },
  message: { type: String, required: true },
  read: { type: Boolean, default: false }
}, base));

const PortfolioSettings = models.PortfolioSettings || model('PortfolioSettings', new Schema({
  key: { type: String, default: 'main', unique: true },
  ownerName: { type: String, default: 'Vedashri Satle' },
  title: { type: String, default: 'Vedashri Satle | Developer' },
  headline: { type: String, default: 'Building Digital Experiences That Make an Impact.' },
  introduction: { type: String, default: 'Final-year Computer Engineering student and developer who enjoys building useful digital products.' },
  about: String,
  email: String,
  githubUrl: String,
  linkedinUrl: String,
  availability: { type: Boolean, default: true },
  profileImage: {
    url: String,
    publicId: String,
    positionX: { type: Number, default: 50 },
    positionY: { type: Number, default: 50 },
    scale: { type: Number, default: 1 }
  }
}, base));

const Resume = models.Resume || model('Resume', new Schema({
  url: String,
  publicId: String,
  originalName: String,
  uploadedAt: Date
}, base));

export { Admin, Project, Certification, Skill, Experience, Achievement, Education, Message, PortfolioSettings, Resume };
