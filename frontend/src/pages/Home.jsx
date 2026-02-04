import React from "react";

const Home = () => {
  const username = localStorage.getItem("userName");
  return (
    <div className="min-h-screen flex justify-center items-center text-xl">
      Welcome , <span className="font-semibold">{username.toUpperCase()}</span>
    </div>
  );
};

export default Home;
