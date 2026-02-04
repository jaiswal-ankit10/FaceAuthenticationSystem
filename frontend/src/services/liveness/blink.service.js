import { EAR_THRESHOLD } from "../../utils/constants";

const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

const eyeAspectRatio = (eye) => {
  const A = distance(eye[1], eye[5]);
  const B = distance(eye[2], eye[4]);
  const C = distance(eye[0], eye[3]);
  return (A + B) / (2.0 * C);
};

export const isBlinking = (landmarks) => {
  const leftEAR = eyeAspectRatio(landmarks.getLeftEye());
  const rightEAR = eyeAspectRatio(landmarks.getRightEye());
  return leftEAR < EAR_THRESHOLD && rightEAR < EAR_THRESHOLD;
};
