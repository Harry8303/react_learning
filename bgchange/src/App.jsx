import React, { useState } from "react";
import ColorButton from "./components/ColorButton";

const App = () => {
  const [color, setColor] = useState("olive");

  // List of colors to render buttons
  const colors = ["olive", "red", "blue", "green", "purple", "orange", "pink"];

  return (
    <div
      className="h-screen w-screen flex flex-col items-center justify-center gap-6 duration-300"
      style={{ backgroundColor: color }}
    >
      <h1 className="text-2xl font-bold text-white drop-shadow-lg">
        Background Changer
      </h1>

      <div className="flex flex-wrap gap-3">
        {colors.map((c) => (
          <ColorButton key={c} color={c} setColor={setColor} />
        ))}
      </div>
    </div>
  );
};

export default App;
