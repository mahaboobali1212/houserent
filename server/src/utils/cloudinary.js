// Mock Cloudinary uploader for local development. Replace with real Cloudinary SDK integration in production.
exports.uploadMock = async (base64OrUrl) => {
  // In production, call Cloudinary API. Here we just return the input as a URL placeholder.
  return { url: base64OrUrl || 'https://via.placeholder.com/800x600' };
};
