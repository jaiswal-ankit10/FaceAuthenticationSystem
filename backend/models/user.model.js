import mongoose from "mongoose";
import bcrypt from "bcrypt";
import { decrypt, encrypt } from "../utils/crypto.js";
const UserSchema = new mongoose.Schema(
  {
    userName: {
      type: String,
      required: true,
      unique: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Please enter a valid email"],
    },
    password: {
      type: String,
      minLength: 6,
      required: true,
      select: false,
    },
    faceDescriptor: {
      type: String,
      required: true,
      select: false,
    },
  },
  {
    timestamps: true,
  },
);

UserSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  this.password = await bcrypt.hash(this.password, 10);
});

UserSchema.methods.setFaceDescriptor = function (descriptorArray) {
  const json = JSON.stringify(descriptorArray);
  this.faceDescriptor = encrypt(json);
};

UserSchema.methods.getFaceDescriptor = function () {
  const decrypted = decrypt(this.faceDescriptor);
  return JSON.parse(decrypted);
};

UserSchema.methods.comparePassword = function (plainPassword) {
  return bcrypt.compare(plainPassword, this.password);
};

const User = mongoose.model("User", UserSchema);
export default User;
