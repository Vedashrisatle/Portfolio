import cloudinary from '../config/cloudinary.js';
export function uploadBuffer(buffer, resourceType='image', folder='portfolio') {
 return new Promise((resolve,reject)=>{ const stream=cloudinary.uploader.upload_stream({folder,resource_type:resourceType},(err,result)=>err?reject(err):resolve({url:result.secure_url,publicId:result.public_id,resourceType:result.resource_type})); stream.end(buffer); });
}
export async function removeAsset(publicId,resourceType='image'){ if(publicId) await cloudinary.uploader.destroy(publicId,{resource_type:resourceType}); }
