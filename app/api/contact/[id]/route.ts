import { NextRequest } from "next/server";
import connectDB from "@/lib/db";
import { successResponse, errorResponse } from "@/lib/api-response";
import Contact from "@/models/contact.model";

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    await connectDB();
    const { id } = await params;
    
    const contact = await Contact.findByIdAndDelete(id);
    if (!contact) return errorResponse("Transmission not found", 404);

    return successResponse({ message: "Transmission purged from logs" });
  } catch (error: any) {
    return errorResponse(error.message);
  }
}
