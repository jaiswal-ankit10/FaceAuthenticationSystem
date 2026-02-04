export default function LivenessOverlay({ step, passed }) {
  const borderColor = passed
    ? "border-green-500"
    : step === "blink"
      ? "border-yellow-400"
      : "border-blue-400";

  return (
    <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
      <div className={`w-56 h-72 border-4 rounded-lg ${borderColor}`} />
    </div>
  );
}
