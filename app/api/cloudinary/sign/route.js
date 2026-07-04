import { NextResponse } from "next/server";
import {
  getCloudinaryClient,
  getCloudinaryConfig,
  isCloudinaryUploadConfigured,
} from "@/lib/cloudinary";

export async function POST(request) {
  if (!isCloudinaryUploadConfigured()) {
    return NextResponse.json(
      { error: "Cloudinary is not configured. Add credentials to .env" },
      { status: 503 }
    );
  }

  try {
    const body = await request.json();
    const folder = body.folder || "portfolio";
    const timestamp = Math.round(Date.now() / 1000);
    const { apiKey, apiSecret, cloudName } = getCloudinaryConfig();

    const cloudinary = getCloudinaryClient();
    const signature = cloudinary.utils.api_sign_request(
      { timestamp, folder },
      apiSecret
    );

    return NextResponse.json({
      timestamp,
      signature,
      folder,
      apiKey,
      cloudName,
    });
  } catch (error) {
    console.error("Cloudinary sign error:", error);
    return NextResponse.json(
      { error: "Failed to generate upload signature." },
      { status: 500 }
    );
  }
}
