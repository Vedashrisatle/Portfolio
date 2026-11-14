import multer from 'multer';
const allowed = new Set(['image/jpeg','image/png','image/webp','application/pdf']);
export const upload = multer({ storage:multer.memoryStorage(), limits:{fileSize:8*1024*1024,files:1}, fileFilter:(req,file,cb)=> allowed.has(file.mimetype) ? cb(null,true) : cb(Object.assign(new Error('Only JPG, PNG, WEBP and PDF files are allowed'),{status:400})) });
