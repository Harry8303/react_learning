import React from "react";

function Card({ username, btnText, src }) {
  return (
    <div className="relative h-[400px] w-[300px] rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105">
      {/* Background Image */}
      <img
        src={src}
        alt="User background"
        className="h-full w-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

      {/* Content */}
      <div className="absolute bottom-6 left-6">
        <h1 className="text-2xl font-bold text-white drop-shadow-md">
          {username}
        </h1>
        <p className="mt-2 text-sm text-gray-200">{btnText || "hello World"}</p>

        {/* Button */}
        <button className="mt-4 px-4 py-2 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-sm font-medium shadow-md hover:shadow-lg hover:from-indigo-600 hover:to-purple-700 transition-all duration-300">
          View Profile
        </button>
      </div>
    </div>
  );
}

export default Card;
