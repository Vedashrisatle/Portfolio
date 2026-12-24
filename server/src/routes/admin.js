import { Router } from 'express';
import { body, validationResult } from 'express-validator';
import { requireAdmin } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';
import { uploadBuffer, removeAsset } from '../utils/upload.js';
import { Project, Certification, Skill, Experience, Achievement, Education, Message, PortfolioSettings, Resume } from '../models/index.js';
const router=Router(); router.use(requireAdmin);
const resources={projects:Project,certifications:Certification,skills:Skill,experience:Experience,achievements:Achievement,education:Education};
router.get('/overview',async(req,res,next)=>{try{const counts=await Promise.all([Project.countDocuments(),Certification.countDocuments(),Skill.countDocuments(),Achievement.countDocuments(),Message.countDocuments()]);res.json({projects:counts[0],certifications:counts[1],skills:counts[2],achievements:counts[3],messages:counts[4]});}catch(e){next(e);}});
for(const [name,Model] of Object.entries(resources)){
 router.get(`/${name}`,async(req,res,next)=>{try{res.json(await Model.find().sort({order:1,createdAt:-1}));}catch(e){next(e);}});
 router.post(`/${name}`,async(req,res,next)=>{try{const doc=await Model.create(req.body);res.status(201).json(doc);}catch(e){next(e);}});
 router.put(`/${name}/:id`,async(req,res,next)=>{try{const doc=await Model.findByIdAndUpdate(req.params.id,req.body,{new:true,runValidators:true});if(!doc)return res.status(404).json({message:'Record not found'});res.json(doc);}catch(e){next(e);}});
 router.delete(`/${name}/:id`,async(req,res,next)=>{try{const doc=await Model.findByIdAndDelete(req.params.id);if(!doc)return res.status(404).json({message:'Record not found'});res.json({message:'Deleted'});}catch(e){next(e);}});
}
const rawMimeTypes = new Set([
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
]);
router.post('/upload',upload.single('file'),async(req,res,next)=>{try{if(!req.file)return res.status(400).json({message:'Choose a file'});const isRaw=rawMimeTypes.has(req.file.mimetype);const asset=await uploadBuffer(req.file.buffer,isRaw?'raw':'image',`portfolio/${req.body.folder||'uploads'}`,req.file.originalname);res.status(201).json(asset);}catch(e){next(e);}});
router.get('/settings',async(req,res,next)=>{try{res.json(await PortfolioSettings.findOneAndUpdate({key:'main'},{$setOnInsert:{key:'main'}},{new:true,upsert:true,setDefaultsOnInsert:true}));}catch(e){next(e);}});
router.put('/settings',async(req,res,next)=>{try{const data={...req.body};delete data._id;delete data.__v;delete data.key;delete data.createdAt;delete data.updatedAt;res.json(await PortfolioSettings.findOneAndUpdate({key:'main'},{$set:data,$setOnInsert:{key:'main'}},{new:true,upsert:true,runValidators:true}));}catch(e){next(e);}});
router.get('/resume',async(req,res,next)=>{try{res.json(await Resume.findOne()||{});}catch(e){next(e);}});
router.post('/resume',upload.single('file'),async(req,res,next)=>{try{if(!req.file||!rawMimeTypes.has(req.file.mimetype))return res.status(400).json({message:'Upload a PDF or Word (.doc, .docx) resume'});const asset=await uploadBuffer(req.file.buffer,'raw','portfolio/resume',req.file.originalname);const old=await Resume.findOne();if(old?.publicId)await removeAsset(old.publicId,'raw');const resume=await Resume.findOneAndUpdate({},{$set:{...asset,originalName:req.file.originalname,uploadedAt:new Date()}},{new:true,upsert:true});res.status(201).json(resume);}catch(e){next(e);}});
router.delete('/resume',async(req,res,next)=>{try{const old=await Resume.findOne();if(old?.publicId)await removeAsset(old.publicId,'raw');await Resume.deleteMany({});res.json({message:'Resume removed'});}catch(e){next(e);}});
router.get('/messages',async(req,res,next)=>{try{res.json(await Message.find().sort({createdAt:-1}));}catch(e){next(e);}});
router.patch('/messages/:id',async(req,res,next)=>{try{const doc=await Message.findByIdAndUpdate(req.params.id,{read:!!req.body.read},{new:true});if(!doc)return res.status(404).json({message:'Message not found'});res.json(doc);}catch(e){next(e);}});
router.delete('/messages/:id',async(req,res,next)=>{try{await Message.findByIdAndDelete(req.params.id);res.json({message:'Deleted'});}catch(e){next(e);}});
export default router;
