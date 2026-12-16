// Asks Cloudinary for a resized WebP/AVIF copy instead of the original upload.
// Any other URL is returned unchanged.
export const optimized = (url, width = 600) => {
  if (typeof url !== "string" || !url.includes("res.cloudinary.com")) return url;
  if (url.includes("/upload/f_auto")) return url;
  return url.replace("/upload/", `/upload/f_auto,q_auto,c_limit,w_${width}/`);
};
