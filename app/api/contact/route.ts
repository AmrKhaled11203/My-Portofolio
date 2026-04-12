import { NextRequest } from "next/server";
import connectDB from "@/lib/db";
import { successResponse, errorResponse } from "@/lib/api-response";
import Contact from "@/models/contact.model";

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();
    const { name, email, message } = body;

    if (!name || !email || !message) {
      return errorResponse("All fields are required", 400);
    }

    const contact = await Contact.create({
      name,
      email,
      message,
    });

    return successResponse(contact, 201);
  } catch (error: any) {
    return errorResponse(error.message);
  }
}

// Optional: GET for admin to see messages
export async function GET() {
  try {
    // TODO: Add Admin check when auth is implemented
    await connectDB();
    const messages = await Contact.find({}).sort({ createdAt: -1 });
    return successResponse(messages);
  } catch (error: any) {
    return errorResponse(error.message);
  }
}
