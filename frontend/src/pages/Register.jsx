import { useForm } from "react-hook-form";
import { useRef, useState } from "react";
import WebcamCapture from "../components/webcam/WebcamCapture";
import LivenessCheck from "../components/liveness/LivenessCheck";
import axios from "axios";
import { Link } from "react-router-dom";

const API_END_POINT = import.meta.env.VITE_AXIOS_INSTANCE;

export default function Register() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const webcamRef = useRef(null);

  const [cameraOn, setCameraOn] = useState(false);
  const [livenessPassed, setLivenessPassed] = useState(false);
  const [faceDescriptor, setFaceDescriptor] = useState(null);
  const [message, setMessage] = useState("");

  const onSubmit = async (data) => {
    if (!livenessPassed) {
      setMessage("Please complete liveness verification");
      return;
    }

    if (!faceDescriptor) {
      setMessage("Please capture your face");
      return;
    }

    try {
      setMessage("");

      await axios.post(`${API_END_POINT}/auth/register`, {
        userName: data.userName,
        email: data.email,
        password: data.password,
        faceDescriptor,
        liveness: {
          passed: true,
          completedAt: Date.now(),
          type: "blink-head",
        },
      });

      setMessage("Signup successful");
    } catch (err) {
      setMessage(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-sm space-y-5"
      >
        <h1 className="text-xl font-semibold text-center">Create account</h1>

        {/* Username */}
        <div>
          <input
            placeholder="Username"
            className="w-full border-b px-1 py-2 focus:outline-none"
            {...register("userName", { required: true })}
          />
          {errors.userName && (
            <p className="text-xs text-red-500">Username required</p>
          )}
        </div>

        {/* Email */}
        <div>
          <input
            type="email"
            placeholder="Email"
            className="w-full border-b px-1 py-2 focus:outline-none"
            {...register("email", { required: true })}
          />
          {errors.email && (
            <p className="text-xs text-red-500">Email required</p>
          )}
        </div>

        {/* Password */}
        <div>
          <input
            type="password"
            placeholder="Password"
            className="w-full border-b px-1 py-2 focus:outline-none"
            {...register("password", { required: true })}
          />
          {errors.password && (
            <p className="text-xs text-red-500">Password required</p>
          )}
        </div>

        {/* Webcam + Liveness */}
        <div className="space-y-2">
          <WebcamCapture
            webcamRef={webcamRef}
            cameraOn={cameraOn}
            setCameraOn={setCameraOn}
            onCapture={setFaceDescriptor}
            disabled={!livenessPassed}
          />

          {cameraOn && !livenessPassed && (
            <div className="text-center mb-2">
              <LivenessCheck
                webcamRef={webcamRef}
                cameraOn={cameraOn}
                onSuccess={() => setLivenessPassed(true)}
              />
            </div>
          )}

          {livenessPassed && (
            <p className="text-xs text-green-600 text-center">
              Liveness verified ✔
            </p>
          )}

          {faceDescriptor && (
            <p className="text-xs text-green-600 text-center">
              Face captured ✔
            </p>
          )}
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-2 text-white rounded-md bg-blue-600"
        >
          {isSubmitting ? "Creating..." : "Sign up"}
        </button>

        <p className="text-center text-sm">
          Already a user?{" "}
          <Link to="/login" className="text-blue-500 underline">
            Login
          </Link>
        </p>

        {message && <p className="text-center text-sm mt-2">{message}</p>}
      </form>
    </div>
  );
}
