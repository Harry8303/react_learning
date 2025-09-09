import React from "react";

const ColorButton = ({ color, setColor }) => {
  return (
    <button
      onClick={() => setColor(color)}
      className="px-4 py-2 rounded-lg text-white font-medium shadow-md transition-all duration-300"
      style={{ backgroundColor: color }}
    >
      {color}
    </button>
  );
};

export default ColorButton;
