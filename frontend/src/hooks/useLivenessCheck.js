import { useEffect, useRef, useState } from "react";
import * as faceapi from "face-api.js";
import { createLivenessEngine } from "../services/liveness/livenessEngine";

export function useLivenessCheck({ webcamRef, enabled }) {
  const [step, setStep] = useState("blink");
  const [passed, setPassed] = useState(false);
  const [error, setError] = useState(null);

  const engineRef = useRef(null);
  const intervalRef = useRef(null);

  const reset = () => {
    engineRef.current?.reset();
    setStep("blink");
    setPassed(false);
    setError(null);
  };

  useEffect(() => {
    if (!enabled) return;

    engineRef.current = createLivenessEngine();

    intervalRef.current = setInterval(async () => {
      const video = webcamRef.current?.video;
      if (!video || video.readyState !== 4) return;

      const detection = await faceapi
        .detectSingleFace(video)
        .withFaceLandmarks();

      if (!detection) return;

      const result = engineRef.current.process(detection.landmarks);

      if (result?.error) {
        setError(result.error);
        reset();
        return;
      }

      setStep(result.step);

      if (result.passed) {
        setPassed(true);
        clearInterval(intervalRef.current);
      }
    }, 200);

    return () => clearInterval(intervalRef.current);
  }, [enabled]);

  return {
    step,
    passed,
    error,
    reset,
  };
}
