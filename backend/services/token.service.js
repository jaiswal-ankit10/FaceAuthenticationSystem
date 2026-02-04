import jwt from "jsonwebtoken";
export const generateToken = (userId) => {
  return jwt.sign(
    {
      sub: userId,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "1h",
      issuer: "face-auth-api",
    },
  );
};
