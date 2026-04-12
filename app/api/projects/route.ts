import { NextRequest } from "next/server";
import connectDB from "@/lib/db";
import { successResponse, errorResponse } from "@/lib/api-response";
import Project from "@/models/project.model";
import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function GET() {
  try {
    await connectDB();
    const projects = await Project.find({}).sort({ createdAt: -1 });
    return successResponse(projects);
  } catch (error: any) {
    return errorResponse(error.message);
  }
}

export async function POST(req: NextRequest) {
  try {
    // TODO: Add Admin check when auth is implemented

    await connectDB();
    const formData = await req.formData();
    
    const title = formData.get("title") as string | null;
    const description = formData.get("description") as string | null;
    const technologies = formData.get("technologies") as string | null;
    const liveLink = formData.get("liveLink") as string | null;
    const githubLink = formData.get("githubLink") as string | null;
    const image = formData.get("image") as File | null;

    let imageUrl = "";
    let cloudinaryId = "";

    if (image) {
      const bytes = await image.arrayBuffer();
      const buffer = Buffer.from(bytes);

      const uploadResult = await new Promise<any>((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: "portfolio_projects" },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        );
        stream.end(buffer);
      });

      imageUrl = uploadResult.secure_url;
      cloudinaryId = uploadResult.public_id;
    } else {
      return errorResponse("Please upload an image", 400);
    }

    const project = await Project.create({
      title,
      description,
      technologies: technologies ? (technologies as string).split(",") : [],
      liveLink,
      githubLink,
      image: imageUrl,
      cloudinaryId,
    });

    return successResponse(project, 201);
  } catch (error: any) {
    return errorResponse(error.message);
  }
}
