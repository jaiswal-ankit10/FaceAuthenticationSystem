import crypto from "crypto";

const ALGORITHM = "aes-256-gcm";
const IV_LENGTH = 12;

let key;

const getKey = () => {
  if (!key) {
    if (!process.env.FACE_DESCRIPTOR_SECRET) {
      throw new Error("FACE_DESCRIPTOR_SECRET is not set");
    }

    key = crypto
      .createHash("sha256")
      .update(process.env.FACE_DESCRIPTOR_SECRET, "utf8")
      .digest();
  }
  return key;
};

export const encrypt = (data) => {
  if (!data) throw new Error("encrypt(): data is required");

  const iv = crypto.randomBytes(IV_LENGTH);
  const cipher = crypto.createCipheriv(ALGORITHM, getKey(), iv);

  const encrypted = Buffer.concat([
    cipher.update(data, "utf8"),
    cipher.final(),
  ]);

  const tag = cipher.getAuthTag();

  return Buffer.concat([iv, tag, encrypted]).toString("base64");
};

export const decrypt = (encryptedData) => {
  if (!encryptedData) throw new Error("decrypt(): data is required");

  const buffer = Buffer.from(encryptedData, "base64");

  const iv = buffer.subarray(0, IV_LENGTH);
  const tag = buffer.subarray(IV_LENGTH, IV_LENGTH + 16);
  const encrypted = buffer.subarray(IV_LENGTH + 16);

  const decipher = crypto.createDecipheriv(ALGORITHM, getKey(), iv);
  decipher.setAuthTag(tag);

  return decipher.update(encrypted, null, "utf8") + decipher.final("utf8");
};
