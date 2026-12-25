import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { AppError } from "../utils/app-error.js";

export const uploadDirectory = path.resolve(process.env.UPLOAD_DIR || "uploads");

const imageTypes = [
  { type: "image/jpeg", ext: "jpg", match: (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff },
  {
    type: "image/png",
    ext: "png",
    match: (b) => b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])),
  },
  { type: "image/gif", ext: "gif", match: (b) => b.subarray(0, 4).toString("latin1") === "GIF8" },
  {
    type: "image/webp",
    ext: "webp",
    match: (b) => b.subarray(0, 4).toString("latin1") === "RIFF" && b.subarray(8, 12).toString("latin1") === "WEBP",
  },
];

export const acceptedImageTypes = imageTypes.map(({ type }) => type);

function r2Config() {
  const { R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET, R2_PUBLIC_URL } = process.env;
  if (!R2_ACCOUNT_ID || !R2_ACCESS_KEY_ID || !R2_SECRET_ACCESS_KEY || !R2_BUCKET || !R2_PUBLIC_URL) {
    if (process.env.NODE_ENV === "production") {
      throw new AppError(
        500,
        "STORAGE_CONFIGURATION_ERROR",
        "Cloudflare R2 credentials must be configured for production uploads.",
      );
    }
    return null;
  }
  return { R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET, R2_PUBLIC_URL };
}

let client;
function getClient(config) {
  client ??= new S3Client({
    region: "auto",
    endpoint: `https://${config.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId: config.R2_ACCESS_KEY_ID,
      secretAccessKey: config.R2_SECRET_ACCESS_KEY,
    },
  });
  return client;
}

export async function storeImage(buffer) {
  const image = imageTypes.find(({ match }) => buffer.length > 12 && match(buffer));
  if (!image) {
    throw new AppError(415, "UNSUPPORTED_IMAGE", "Upload a JPEG, PNG, WebP or GIF image.");
  }

  const now = new Date();
  const relativeKey = `${now.getUTCFullYear()}/${String(now.getUTCMonth() + 1).padStart(2, "0")}/${randomUUID()}.${image.ext}`;
  const config = r2Config();

  if (config) {
    await getClient(config).send(
      new PutObjectCommand({
        Bucket: config.R2_BUCKET,
        Key: `uploads/${relativeKey}`,
        Body: buffer,
        ContentType: image.type,
        CacheControl: "public, max-age=31536000, immutable",
      }),
    );
    return {
      url: `${config.R2_PUBLIC_URL.replace(/\/+$/, "")}/uploads/${relativeKey}`,
      storage: "cloudflare-r2",
    };
  }

  const filePath = path.join(uploadDirectory, relativeKey);
  await mkdir(path.dirname(filePath), { recursive: true });
  await writeFile(filePath, buffer);
  return { url: `/uploads/${relativeKey}`, storage: "local" };
}
