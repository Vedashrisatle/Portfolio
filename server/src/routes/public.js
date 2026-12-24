import { Router } from 'express';
import { body, validationResult } from 'express-validator';
import cloudinary from '../config/cloudinary.js';
import { Project, Certification, Skill, Experience, Achievement, Education, Message, PortfolioSettings, Resume } from '../models/index.js';
const router=Router();
router.get('/portfolio',async(req,res,next)=>{try{const [settings,projects,certifications,skills,experience,achievements,education,resume]=await Promise.all([PortfolioSettings.findOne({key:'main'}),Project.find().sort({order:1,createdAt:-1}),Certification.find().sort({createdAt:-1}),Skill.find().sort({category:1,order:1}),Experience.find().sort({order:1}),Achievement.find().sort({order:1}),Education.find().sort({order:1}),Resume.findOne()]);res.json({settings,projects,certifications,skills,experience,achievements,education,resume});}catch(e){next(e);}});
router.post('/messages',[body('name').trim().isLength({min:2,max:80}),body('email').isEmail().normalizeEmail(),body('subject').trim().isLength({min:2,max:120}),body('message').trim().isLength({min:10,max:3000})],async(req,res,next)=>{try{const errors=validationResult(req);if(!errors.isEmpty())return res.status(400).json({message:'Please check the form fields'});const msg=await Message.create({name:req.body.name,email:req.body.email,subject:req.body.subject,message:req.body.message});res.status(201).json({message:'Message sent successfully',id:msg.id});}catch(e){next(e);}});
router.get('/resume/download', async (req, res, next) => {
  try {
    const resume = await Resume.findOne();
    if (!resume?.url) {
      return res.status(404).json({ message: 'Resume not found' });
    }

    let upstream = await fetch(resume.url);
    if (!upstream.ok && resume.publicId) {
      const signedUrl = cloudinary.url(resume.publicId, {
        resource_type: resume.resourceType || 'raw',
        type: 'upload',
        sign_url: true,
        secure: true,
      });
      upstream = await fetch(signedUrl);
    }
    if (!upstream.ok) {
      return res.status(502).json({
        message: 'Unable to retrieve resume file',
        status: upstream.status,
      });
    }

    const filename = (resume.originalName || 'resume.pdf').replace(/["\r\n]/g, '');
    const lower = filename.toLowerCase();
    let contentType = upstream.headers.get('content-type') || 'application/octet-stream';
    if (lower.endsWith('.pdf')) contentType = 'application/pdf';
    else if (lower.endsWith('.docx')) contentType = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
    else if (lower.endsWith('.doc')) contentType = 'application/msword';

    const buffer = Buffer.from(await upstream.arrayBuffer());
    res.setHeader('Content-Type', contentType);
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.setHeader('Content-Length', buffer.length);
    res.send(buffer);
  } catch (e) {
    next(e);
  }
});
export default router;
