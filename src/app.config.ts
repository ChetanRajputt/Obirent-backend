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
