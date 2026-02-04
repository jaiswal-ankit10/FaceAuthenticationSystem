const LIVENESS_MAX_AGE_MS = 30_000; // 30 seconds

export const validateLiveness = (liveness) => {
  if (!liveness || typeof liveness !== "object") {
    return { valid: false, reason: "Liveness data missing" };
  }

  const { passed, completedAt, type } = liveness;

  if (!passed) {
    return { valid: false, reason: "Liveness not passed" };
  }

  if (!completedAt || typeof completedAt !== "number") {
    return { valid: false, reason: "Invalid liveness timestamp" };
  }

  if (Date.now() - completedAt > LIVENESS_MAX_AGE_MS) {
    return { valid: false, reason: "Liveness expired" };
  }

  if (!["blink-head"].includes(type)) {
    return { valid: false, reason: "Unsupported liveness type" };
  }

  return { valid: true };
};
