const requireEnv = (key: string): string => {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Missing environment variable: ${key}`);
  }
  return value;
};

export const NODE_ENV = process.env.NODE_ENV || "development";
export const PORT = Number(process.env.PORT) || 5000;
export const MONGODB_DATABASE_URI = requireEnv("MONGODB_DATABASE_URI");
export const CLIENT_ORIGIN = requireEnv("CLIENT_ORIGIN");

export const JWT_SECRET = requireEnv("JWT_SECRET");

if (JWT_SECRET.length < 32) {
  throw new Error("JWT_SECRET must be at least 32 characters long");
}

export const AWS_REGION = requireEnv("AWS_REGION");
export const S3_BUCKET_NAME = requireEnv("S3_BUCKET_NAME");
export const S3_PUBLIC_BASE_URL = requireEnv("S3_PUBLIC_BASE_URL").replace(/\/+$/, "");
