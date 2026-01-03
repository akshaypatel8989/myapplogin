// import mongoose from "mongoose";

// let isConnected = false;

// export const connectDB = async () => {
//   if (isConnected) return;

//   try {
//     await mongoose.connect(process.env.MONGO_URI, {
//       dbName: "nextAuthDB",
//     });
//     isConnected = true;
//     console.log("MongoDB connected");
//   } catch (error) {
//     console.log("MongoDB connection error:", error);
//   }
// };
import mongoose from "mongoose";

let isConnected = false;

export const connectDB = async () => {
  if (isConnected) return;

  if (!process.env.MONGO_URI) {
    throw new Error("❌ MONGO_URI is missing in .env.local");
  }

  try {
    await mongoose.connect(process.env.MONGO_URI, {
      dbName: "nextAuthDB",
    });

    isConnected = true;
    console.log("✅ MongoDB Connected");
  } catch (error) {
    console.error("MongoDB connection error:", error);
    throw error;
  }
};
