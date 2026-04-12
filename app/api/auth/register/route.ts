import { NextRequest } from "next/server";
import bcrypt from "bcryptjs";
import User from "@/models/user.model";
import connectDB from "@/lib/db";
import { successResponse, errorResponse } from "@/lib/api-response";
import { generateToken } from "@/lib/jwt";

export async function POST(req: NextRequest) {
  try {
    const { name, email, password } = await req.json();

    if (!name || !email || !password) {
      return errorResponse("All fields are required", 400);
    }

    await connectDB();

    const userExists = await User.findOne({ email });
    if (userExists) {
      return errorResponse("User already exists", 400);
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({ name, email, password: hashedPassword });

    const token = generateToken(user._id.toString());
    const res = successResponse({
      _id: user._id,
      name: user.name,
      email: user.email,
      token,
    }, 201);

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
