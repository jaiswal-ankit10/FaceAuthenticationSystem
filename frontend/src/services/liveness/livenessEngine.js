import { isBlinking } from "./blink.service";
import { isHeadLeft, isHeadRight } from "./headpose.service";
import { STEP_TIMEOUT_MS } from "../../utils/constants";

export function createLivenessEngine() {
  let step = "blink";
  let stepStartedAt = Date.now();

  const reset = () => {
    step = "blink";
    stepStartedAt = Date.now();
  };

  const checkTimeout = () => {
    if (Date.now() - stepStartedAt > STEP_TIMEOUT_MS) {
      reset();
      return { error: "Liveness check timed out" };
    }
    return null;
  };

  const process = (landmarks) => {
    const timeoutError = checkTimeout();
    if (timeoutError) return timeoutError;

    if (step === "blink" && isBlinking(landmarks)) {
      step = "left";
      stepStartedAt = Date.now();
      return { step };
    }

    if (step === "left" && isHeadLeft(landmarks)) {
      step = "right";
      stepStartedAt = Date.now();
      return { step };
    }

    if (step === "right" && isHeadRight(landmarks)) {
      step = "success";
      return { step, passed: true };
    }

    return { step };
  };

  return {
    process,
    reset,
    getStep: () => step,
  };
}
