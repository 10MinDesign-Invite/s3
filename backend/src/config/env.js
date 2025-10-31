// src/config/env.js
import dotenv from "dotenv";
dotenv.config();

export const AWS_KEY = process.env.AWS_KEY;
export const AWS_SECRET = process.env.AWS_SECRET;
export const AWS_REGION = process.env.AWS_REGION;
export const BUCKET_NAME = process.env.BUCKET_NAME;
