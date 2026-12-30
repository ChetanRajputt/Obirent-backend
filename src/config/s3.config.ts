import { S3Client } from "@aws-sdk/client-s3";
import { AWS_REGION } from "../app.config.js";

// Credentials are not passed here on purpose: the SDK finds them itself.
// Locally it reads AWS_ACCESS_KEY_ID / AWS_SECRET_ACCESS_KEY from .env; on AWS hosting it uses the attached IAM role.
export const s3Client = new S3Client({ region: AWS_REGION });