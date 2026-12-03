import { v2 as cloudinary } from "cloudinary";
import { Readable } from "node:stream";

function getCloudinary() {
  const config = {
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  };
  const missingSettings = Object.entries(config)
    .filter(([, value]) => !value)
    .map(([name]) => name);

  if (missingSettings.length > 0) {
    throw new Error(
      `Missing Cloudinary configuration: ${missingSettings.join(", ")}.`
    );
  }

  cloudinary.config(config);
  return cloudinary;
}

export function uploadTaskImage(buffer) {
  const client = getCloudinary();

  return new Promise((resolve, reject) => {
    const uploadStream = client.uploader.upload_stream(
      {
        folder: "pulsework/tasks",
        resource_type: "image",
      },
      (error, result) => {
        if (error) {
          reject(error);
          return;
        }

        if (!result) {
          reject(new Error("Cloudinary returned no upload result."));
          return;
        }

        resolve(result);
      }
    );

    Readable.from([buffer]).pipe(uploadStream).on("error", reject);
  });
}

export function deleteTaskImage(publicId) {
  return getCloudinary().uploader.destroy(publicId, {
    resource_type: "image",
  });
}
