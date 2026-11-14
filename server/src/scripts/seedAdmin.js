import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { Admin } from '../models/index.js';
const run=async()=>{try{await mongoose.connect(process.env.MONGODB_URI);const {ADMIN_NAME,ADMIN_EMAIL,ADMIN_PASSWORD}=process.env;if(!ADMIN_NAME||!ADMIN_EMAIL||!ADMIN_PASSWORD||ADMIN_PASSWORD.length<12)throw new Error('Set ADMIN_NAME, ADMIN_EMAIL and ADMIN_PASSWORD (minimum 12 characters) in .env');const email=ADMIN_EMAIL.toLowerCase();if(await Admin.exists({email}))throw new Error('An admin with this email already exists; seed will not overwrite it.');await Admin.create({name:ADMIN_NAME,email,passwordHash:await bcrypt.hash(ADMIN_PASSWORD,12)});console.log(`Admin created: ${email}`);}catch(e){console.error(e.message);process.exitCode=1;}finally{await mongoose.disconnect();}};run();
