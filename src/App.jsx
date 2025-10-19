import React, { useState } from "react";
import "./App.css";
import IntroScreen from "./components/IntroScreen";
import LoveSky from "./components/LoveSky";

function App() {
  const [showSky, setShowSky] = useState(false);

  return (
    <div className={`app-container ${showSky ? "fade-out" : "fade-in"}`}>
      {!showSky ? (
        <IntroScreen onNext={() => setShowSky(true)} />
      ) : (
        <LoveSky />
      )}
    </div>
  );
}

export default App;
