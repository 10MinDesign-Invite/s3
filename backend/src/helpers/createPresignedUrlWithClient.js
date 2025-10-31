import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { AWS_KEY, AWS_REGION, AWS_SECRET } from "../config/env.js";


// create client once
export const client = new S3Client({ region:AWS_REGION,
  credentials:{
    accessKeyId:`${AWS_KEY}`,
    secretAccessKey:`${AWS_SECRET}`
  } 
});

export const createPresignedUrlWithClient = ({ bucket, key }) => {
  const command = new PutObjectCommand({ Bucket: bucket, Key: key });
  return getSignedUrl(client, command, { expiresIn: 3600 });
};