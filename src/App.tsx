import React from "react";

function App() {
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        margin: 0,
        padding: 0,
      }}
    >
      <iframe
        src="https://kinopio.club/embed/?spaceId=dw0lBhJMH6C8JcFHdCANh&zoom=100"
        style={{
          width: "100%",
          height: "100%",
          border: 0,
          borderRadius: "0px",
        }}
        title="Kinopio Fullscreen"
      />
    </div>
  );
}

export default App;
