import { v2 as cloudinary } from "cloudinary";

function parseCloudinaryUrl() {
  const url = process.env.CLOUDINARY_URL;

  if (!url) return null;

  const match = url.match(/^cloudinary:\/\/([^:]+):([^@]+)@(.+)$/);

  if (!match) return null;

  return {
    apiKey: match[1],
    apiSecret: match[2],
    cloudName: match[3],
  };
}

export function getCloudinaryConfig() {
  const fromUrl = parseCloudinaryUrl();

  return {
    cloudName:
      process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ||
      fromUrl?.cloudName ||
      "",
    apiKey: process.env.CLOUDINARY_API_KEY || fromUrl?.apiKey || "",
    apiSecret: process.env.CLOUDINARY_API_SECRET || fromUrl?.apiSecret || "",
  };
}

export function getCloudName() {
  return getCloudinaryConfig().cloudName;
}

export function isCloudinaryConfigured() {
  return Boolean(getCloudName());
}

export function isCloudinaryUploadConfigured() {
  const { cloudName, apiKey, apiSecret } = getCloudinaryConfig();

  return Boolean(
    cloudName &&
      apiKey &&
      apiSecret &&
      apiKey !== "your-api-key" &&
      apiSecret !== "your-api-secret"
  );
}

export function getCloudinaryClient() {
  if (!isCloudinaryUploadConfigured()) {
    throw new Error("Cloudinary upload is not configured.");
  }

  if (process.env.CLOUDINARY_URL) {
    cloudinary.config({ cloudinary_url: process.env.CLOUDINARY_URL, secure: true });
  } else {
    const { cloudName, apiKey, apiSecret } = getCloudinaryConfig();
    cloudinary.config({
      cloud_name: cloudName,
      api_key: apiKey,
      api_secret: apiSecret,
      secure: true,
    });
  }

  return cloudinary;
}

/** Build Cloudinary delivery URL for image or video */
export function getCloudinaryUrl(publicId, options = {}) {
  const cloudName = getCloudName();
  if (!cloudName) return "";

  const {
    resourceType = "image",
    width,
    height,
    crop = "fill",
    quality = "auto",
    format = "auto",
  } = options;

  const transforms = [
    width && `w_${width}`,
    height && `h_${height}`,
    crop && `c_${crop}`,
    `q_${quality}`,
    `f_${format}`,
  ]
    .filter(Boolean)
    .join(",");

  const transformPath = transforms ? `${transforms}/` : "";
  return `https://res.cloudinary.com/${cloudName}/${resourceType}/upload/${transformPath}${publicId}`;
}

/** Video thumbnail from Cloudinary */
export function getCloudinaryVideoPoster(publicId, options = {}) {
  return getCloudinaryUrl(publicId, {
    resourceType: "video",
    format: "jpg",
    ...options,
  });
}
