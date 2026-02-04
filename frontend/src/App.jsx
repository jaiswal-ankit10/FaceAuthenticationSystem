import { Routes, Route, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";

import Register from "./pages/Register";
import Login from "./pages/Login";
import { loadFaceModels } from "./utils/faceApi.util";

function App() {
  const [modelsLoaded, setModelsLoaded] = useState(false);

  useEffect(() => {
    loadFaceModels()
      .then(() => setModelsLoaded(true))
      .catch(console.error);
  }, []);

  if (!modelsLoaded) {
    return <p>Loading face recognition models...</p>;
  }

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
    </Routes>
  );
}

export default App;
