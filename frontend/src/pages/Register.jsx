import { useForm } from "react-hook-form";
import { useState } from "react";
import WebcamCapture from "../components/WebcamCapture";
import axios from "axios";
import { Link } from "react-router-dom";

const API_END_POINT = import.meta.env.VITE_AXIOS_INSTANCE;

export default function Register() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const [faceDescriptor, setFaceDescriptor] = useState(null);
  const [message, setMessage] = useState("");

  //   const onFaceCapture = (descriptor) => {
  //     setFaceDescriptor(descriptor);
  //   };

  const onSubmit = async (data) => {
    if (!faceDescriptor) {
      setMessage("Please capture your face before signing up");
      return;
    }

    try {
      setMessage("");

      await axios.post(`${API_END_POINT}/auth/register`, {
        userName: data.userName,
        email: data.email,
        password: data.password,
        faceDescriptor,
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
        <h1 className="text-xl font-semibold text-center ">Create account</h1>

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

        {/* Face */}
        <WebcamCapture onCapture={setFaceDescriptor} />
        {faceDescriptor && (
          <p className="text-xs text-green-600">Face captured ✔</p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-2 border border-gray-100 text-white rounded-md cursor-pointer bg-blue-600 "
        >
          {isSubmitting ? "Creating..." : "Sign up"}
        </button>
        <p className="text-center">
          Already user{" "}
          <span className="text-blue-500 underline cursor-pointer">
            <Link to={"/login"}>Login</Link>
          </span>
        </p>
        {message && (
          <p className="text-center text-sm">
            {message} You can login now{" "}
            <span className="text-blue-500 underline cursor-pointer">
              <Link to={"/login"}>Login</Link>
            </span>
          </p>
        )}
      </form>
    </div>
  );
}
