import { useLivenessCheck } from "../../hooks/useLivenessCheck";

export default function LivenessCheck({ webcamRef, cameraOn, onSuccess }) {
  const { step, passed, error } = useLivenessCheck({
    webcamRef,
    enabled: cameraOn,
  });

  // Notify parent ONCE
  if (passed) {
    onSuccess();
  }

  return (
    <div className="w-full flex flex-col items-center gap-2 mt-2">
      <div className="px-4 py-2 rounded-md bg-yellow-100 text-black font-semibold text-sm">
        {step === "blink" && "Please blink your eyes"}
        {step === "left" && "Turn your head to the left"}
        {step === "right" && "Turn your head to the right"}
        {step === "success" && "Liveness verified ✅"}
      </div>

      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}
