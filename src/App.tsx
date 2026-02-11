import { useState } from "react";
import FileUpload from "./components/FileUpload";
import "./App.css";

function App() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        backgroundColor: "#ffffff",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <FileUpload />
    </div>
  );
}

export default App;
