import { NextRequest } from "next/server";
import bcrypt from "bcryptjs";
import User from "@/models/user.model";
import connectDB from "@/lib/db";
import { successResponse, errorResponse } from "@/lib/api-response";
import { generateToken } from "@/lib/jwt";

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return errorResponse("Email and password are required", 400);
    }

    await connectDB();

    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      return errorResponse("Invalid credentials", 401);
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return errorResponse("Invalid credentials", 401);
    }

    const token = generateToken(user._id.toString());
    const res = successResponse({
      _id: user._id,
      name: user.name,
      email: user.email,
      token,
    });
    
    res.cookies.set("adminToken", token, { 
      httpOnly: true, 
      path: "/", 
      maxAge: 30 * 24 * 60 * 60 
    });
    
    return res;
  } catch (error: any) {
    return errorResponse(error.message);
  }
}
