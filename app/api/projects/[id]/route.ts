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

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    await connectDB();
    const { id } = await params;
    const project = await Project.findById(id);
    if (!project) return errorResponse("Project not found", 404);
    
    return successResponse(project);
  } catch (error: any) {
    return errorResponse(error.message);
  }
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    // TODO: Add Admin check when auth is implemented

    await connectDB();
    const { id } = await params;
    
    // In actual implementation, depending on if it's form-data or JSON
    // The previous implementation used JSON? Let's check frontend.
    // Assuming formData if we want to change images, otherwise JSON.
    // For now we assume JSON if there's no image being updated, or we just use req.json().
    // If it's pure JSON update:
    let body;
    try {
      body = await req.json();
    } catch {
      body = {};
    }

    const project = await Project.findByIdAndUpdate(id, body, { new: true });
    if (!project) return errorResponse("Project not found", 404);

    return successResponse(project);
  } catch (error: any) {
    return errorResponse(error.message);
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    // TODO: Add Admin check when auth is implemented

    await connectDB();
    const { id } = await params;
    
    const project = await Project.findById(id);
    if (!project) return errorResponse("Project not found", 404);

    if ((project as any).cloudinaryId) {
      await cloudinary.uploader.destroy((project as any).cloudinaryId);
    }

    await project.deleteOne();
    return successResponse({ message: "Project removed" });
  } catch (error: any) {
    return errorResponse(error.message);
  }
}
