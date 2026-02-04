import { useForm } from "react-hook-form";
import { useState } from "react";
import WebcamCapture from "../components/WebcamCapture";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

const API_END_POINT = import.meta.env.VITE_AXIOS_INSTANCE;

export default function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const navigate = useNavigate();

  const [faceDescriptor, setFaceDescriptor] = useState(null);
  const [message, setMessage] = useState("");

  const onSubmit = async (data) => {
    if (!faceDescriptor) {
      setMessage("Please capture your face to login");
      return;
    }

    try {
      setMessage("");

      const res = await axios.post(`${API_END_POINT}/auth/login`, {
        email: data.email,
        password: data.password,
        faceDescriptor,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("userName", res.data.user.userName);
      setMessage("Login successful");
      navigate("/home");
    } catch (err) {
      setMessage(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-sm space-y-5"
      >
        <h1 className="text-xl font-semibold text-center">Login</h1>

        <input
          type="email"
          placeholder="Email"
          className="w-full border-b px-1 py-2 focus:outline-none"
          {...register("email", { required: true })}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border-b px-1 py-2 focus:outline-none"
          {...register("password", { required: true })}
        />

        <WebcamCapture onCapture={setFaceDescriptor} />
        {faceDescriptor && (
          <p className="text-xs text-green-600">Face captured ✔</p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-2 border border-gray-100 rounded-md bg-green-400 cursor-pointer"
        >
          {isSubmitting ? "Logging in..." : "Login"}
        </button>
        <p className="text-center">
          New user{" "}
          <span className="text-blue-400 underline cursor-pointer">
            <Link to={"/register"}>Register now</Link>
          </span>
        </p>
        {message && <p className="text-center text-sm">{message}</p>}
      </form>
    </div>
  );
}
