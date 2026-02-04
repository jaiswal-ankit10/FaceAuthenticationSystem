import { YAW_LEFT_THRESHOLD, YAW_RIGHT_THRESHOLD } from "../../utils/constants";

export const getYaw = (landmarks) => {
  const nose = landmarks.getNose()[3];
  const leftEye = landmarks.getLeftEye()[0];
  const rightEye = landmarks.getRightEye()[3];

  return nose.x - (leftEye.x + rightEye.x) / 2;
};

export const isHeadLeft = (landmarks) => getYaw(landmarks) < YAW_LEFT_THRESHOLD;

export const isHeadRight = (landmarks) =>
  getYaw(landmarks) > YAW_RIGHT_THRESHOLD;
``;
