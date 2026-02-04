import User from "../models/user.model.js";
import { generateToken } from "../services/token.service.js";
import { euclideanDistance } from "../utils/distance.js";
import { validateLiveness } from "../validators/liveness.validator.js";
const FACE_MATCH_THRESHOLD = 0.45;
export const registerUser = async (req, res) => {
  try {
    const { userName, email, password, faceDescriptor, liveness } = req.body;
    if (!userName || !email || !password || !faceDescriptor) {
      return res.status(400).json({
        message: "Username,Email, password, and face data are required",
      });
    }

    const livenessCheck = validateLiveness(liveness);
    if (!livenessCheck.valid) {
      return res.status(400).json({
        message: livenessCheck.reason,
      });
    }

    if (!Array.isArray(faceDescriptor) || faceDescriptor.length < 100) {
      return res.status(400).json({
        message: "Invalid face descriptor",
      });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({
        message: "User already exists",
      });
    }

    const user = new User({ userName, email, password });
    user.setFaceDescriptor(faceDescriptor);
    await user.save();
    return res.status(201).json({
      message: "User registered successfully",
    });
  } catch (error) {
    console.error("Register error:", error);
    return res.status(500).json({
      message: "Registration failed",
    });
  }
};
export const login = async (req, res) => {
  try {
    const { email, password, faceDescriptor, liveness } = req.body;
    if (!email || !password || !faceDescriptor) {
      return res.status(400).json({
        message: "Email,Passwors and FaceDescriptor is required",
      });
    }

    const livenessCheck = validateLiveness(liveness);
    if (!livenessCheck.valid) {
      return res.status(401).json({
        message: livenessCheck.reason,
      });
    }

    const user = await User.findOne({ email }).select(
      "+password +faceDescriptor",
    );
    if (!user) {
      return res.status(401).json({
        message: "Invalid Credentials",
      });
    }

    const passwordMatch = await user.comparePassword(password);
    if (!passwordMatch) {
      return res.status(401).json({
        message: "Invalid Credentials",
      });
    }

    const storedDescriptor = user.getFaceDescriptor();
    const distance = euclideanDistance(storedDescriptor, faceDescriptor);

    if (distance > FACE_MATCH_THRESHOLD) {
      return res.status(401).json({
        message: "Face verification failed",
      });
    }

    const token = generateToken(user);
    return res.status(200).json({
      token,
      user: {
        id: user._id,
        userName: user.userName,
        email: user.email,
      },
      message: "Login successful",
    });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({
      message: "Login failed",
    });
  }
};

export const getUsers = async (req, res) => {
  const users = await User.find();

  return res.status(200).json({
    users,
    message: "User Fetched Successfully",
  });
};
export const getUserById = async (req, res) => {
  const { id } = req.params;

  const user = await User.findById(id);

  return res.status(200).json({
    user,
    message: "User Fetched Successfully",
  });
};
