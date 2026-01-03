import { connectDB } from "../../../lib/db";
import User from "../../../models/User";
import jwt from "jsonwebtoken";

export async function GET(req) {
  await connectDB();

  const authHeader = req.headers.get("authorization");

  if (!authHeader) {
    return new Response(JSON.stringify({ message: "Unauthorized" }), { status: 401 });
  }

  const token = authHeader.split(" ")[1]; // Bearer token

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id).select("-password");

    return new Response(JSON.stringify(user), { status: 200 });
  } catch (err) {
    return new Response(JSON.stringify({ message: "Invalid token" }), { status: 401 });
  }
}
