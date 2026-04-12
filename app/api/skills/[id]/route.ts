import { NextRequest } from "next/server";
import connectDB from "@/lib/db";
import { successResponse, errorResponse } from "@/lib/api-response";
import Skill from "@/models/skill.model";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    await connectDB();
    const { id } = await params;
    const skill = await Skill.findById(id);
    if (!skill) return errorResponse("Skill not found", 404);
    
    return successResponse(skill);
  } catch (error: any) {
    return errorResponse(error.message);
  }
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    await connectDB();
    const { id } = await params;
    const body = await req.json();

    const skill = await Skill.findByIdAndUpdate(id, body, { new: true });
    if (!skill) return errorResponse("Skill not found", 404);

    return successResponse(skill);
  } catch (error: any) {
    return errorResponse(error.message);
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    await connectDB();
    const { id } = await params;
    
    const skill = await Skill.findByIdAndDelete(id);
    if (!skill) return errorResponse("Skill module not found", 404);

    return successResponse({ message: "Skill module purged from registry" });
  } catch (error: any) {
    return errorResponse(error.message);
  }
}
