import { NextRequest } from "next/server";
import connectDB from "@/lib/db";
import { successResponse, errorResponse } from "@/lib/api-response";
import Skill from "@/models/skill.model";

export async function GET() {
  try {
    await connectDB();
    const skills = await Skill.find({}).sort({ category: 1, name: 1 });
    return successResponse(skills);
  } catch (error: any) {
    return errorResponse(error.message);
  }
}

export async function POST(req: NextRequest) {
  try {
    // TODO: Add Admin check when auth is implemented
    await connectDB();
    const body = await req.json();
    
    const { name, category, level, icon } = body;

    if (!name) {
      return errorResponse("Name is required", 400);
    }

    const skill = await Skill.create({
      name,
      category,
      level,
      icon,
    });

    return successResponse(skill, 201);
  } catch (error: any) {
    return errorResponse(error.message);
  }
}
