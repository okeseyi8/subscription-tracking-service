import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      minlength: 3,
      maxlength: 50,
      trim: true,
      type: String,
      required: [true, "Name is required"],
    },
    email: {
      unique: true,
      trim: true,
      type: String,
      required: [true, "Email is required"],
      match: [/\S+@\S+\.\S+/, "Please provide a valid email address"],
      lowercase: true,
    },
    password: {
      trim: true,
      type: String,
      required: [true, "Password is required"],
      minlength: 6,
    },
  },
  {
    timestamps: true,
  },
);

const User = mongoose.model("User", userSchema);

export default User;
