import axios from 'axios';

/**
 * Uploads a file directly to Cloudinary from the frontend.
 * @param {File} file - The file to upload.
 * @returns {Promise<string>} - The URL of the uploaded image.
 */
export const uploadImageToCloudinary = async (file) => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', 'mess_owner'); // As per user reference
  
  try {
    const response = await axios.post(
      'https://api.cloudinary.com/v1_1/dd8oitnyu/image/upload', 
      formData
    );
    return response.data.secure_url || response.data.url;
  } catch (error) {
    console.error('Cloudinary Upload Error:', error);
    throw new Error('Failed to upload image. Please try again.');
  }
};
