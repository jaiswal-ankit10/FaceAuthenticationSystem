import { useRef, useState, useEffect } from "react";
import Webcam from "react-webcam";
import * as faceapi from "face-api.js";

const videoConstraints = {
  width: 640,
  height: 480,
  facingMode: "user",
};

export default function WebcamCapture({ onCapture }) {
  const webcamRef = useRef(null);

  const [cameraOn, setCameraOn] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Stop camera stream when disabled
  useEffect(() => {
    if (!cameraOn && webcamRef.current?.video?.srcObject) {
      webcamRef.current.video.srcObject
        .getTracks()
        .forEach((track) => track.stop());
    }
  }, [cameraOn]);

  const captureFace = async () => {
    setError(null);
    setLoading(true);

    try {
      const video = webcamRef.current?.video;

      if (!video || video.readyState !== 4) {
        throw new Error("Camera not ready");
      }

      const detection = await faceapi
        .detectSingleFace(video)
        .withFaceLandmarks()
        .withFaceDescriptor();

      if (!detection) {
        throw new Error("No face detected");
      }

      onCapture(Array.from(detection.descriptor));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ textAlign: "center" }}>
      {!cameraOn ? (
        <button
          onClick={() => setCameraOn(true)}
          className="border border-gray-400 px-2 py-1 rounded cursor-pointer"
        >
          Enable Camera
        </button>
      ) : (
        <>
          <Webcam
            ref={webcamRef}
            audio={false}
            videoConstraints={videoConstraints}
            screenshotFormat="image/jpeg"
            style={{ borderRadius: "8px" }}
          />

          <div style={{ marginTop: "1rem" }}>
            <button
              onClick={captureFace}
              disabled={loading}
              className="border border-gray-400 px-2 py-1 rounded cursor-pointer"
            >
              {loading ? "Scanning..." : "Capture Face"}
            </button>

            <button
              onClick={() => setCameraOn(false)}
              style={{ marginLeft: "0.5rem" }}
              className="border border-gray-400 px-2 py-1 rounded cursor-pointer"
            >
              Disable Camera
            </button>
          </div>
        </>
      )}

      {error && <p style={{ color: "red", marginTop: "0.5rem" }}>{error}</p>}
    </div>
  );
}
