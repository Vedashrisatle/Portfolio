import cloudinary from '../config/cloudinary.js';

function sanitizeFilename(name = '') {
  return name.replace(/[^a-zA-Z0-9._-]/g, '_');
}

export function uploadBuffer(buffer, resourceType = 'image', folder = 'portfolio', originalName = '') {
  return new Promise((resolve, reject) => {
    const options = { folder, resource_type: resourceType };

    // For raw files (PDF, DOC, DOCX), preserve the original file extension in Cloudinary public_id
    // so downloads keep the exact uploaded format.
    if (resourceType === 'raw' && originalName) {
      const safeName = sanitizeFilename(originalName);
      options.public_id = `${Date.now()}-${safeName}`;
      options.use_filename = true;
      options.unique_filename = false;
    }

    const stream = cloudinary.uploader.upload_stream(options, (err, result) =>
      err
        ? reject(err)
        : resolve({
            url: result.secure_url,
            publicId: result.public_id,
            resourceType: result.resource_type,
          })
    );
    stream.end(buffer);
  });
}

export async function removeAsset(publicId, resourceType = 'image') {
  if (publicId) {
    await cloudinary.uploader.destroy(publicId, { resource_type: resourceType });
  }
}
