import jwt from 'jsonwebtoken';
import { Admin } from '../models/index.js';
export async function requireAdmin(req,res,next) {
  try {
    const token=req.cookies?.[process.env.COOKIE_NAME || 'portfolio_admin'];
    if(!token) return res.status(401).json({message:'Authentication required'});
    const payload=jwt.verify(token,process.env.JWT_SECRET);
    const admin=await Admin.findById(payload.sub).select('_id name email');
    if(!admin) return res.status(401).json({message:'Session is no longer valid'});
    req.admin=admin; next();
  } catch { return res.status(401).json({message:'Invalid or expired session'}); }
}
