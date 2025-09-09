import React from "react";
import Card from "./components/Card";

const App = () => {
  return (
    <div>
      <div className="flex flex-row min-h-screen items-center justify-center bg-gray-600 p-4 space-x-12">
        <Card
          username="dog"
          btnText="1"
          src="https://images.unsplash.com/photo-1546961329-78bef0414d7c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8MTB8fHVzZXJ8ZW58MHx8MHx8&auto=format&fit=crop&w=800&q=60"
        />
        <Card
          username="Cat"
          // btnText="2"
          src="https://images.unsplash.com/photo-1756747840159-f81cc8607ece?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        />
      </div>
    </div>
  );
};

export default App;
