import mongoose, { Schema, Document } from "mongoose";

// Define the interface for TypeScript
export interface IUser extends Document {
  id: string;
  username: string;
  email: string;
  password: string;
}

// Create schema
const UserSchema: Schema = new Schema(
  {
    id: {
      type: String,
      default: () => new mongoose.Types.UUID(), // MongoDB doesn't use UUID by default, this creates one
      unique: true,
    },
    username: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true, // usually email should be unique
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
    },
  },
  {
    collection: "user_details", // same as your Sequelize table name
    timestamps: false, // set true if you want createdAt/updatedAt
  }
);

// Create model
const UserDetails = mongoose.model<IUser>("UserDetails", UserSchema);

export default UserDetails;
