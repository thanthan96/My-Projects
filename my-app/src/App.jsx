import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import TabButton from "./components/TabButton";

function App() {
  return (
    <>
      <h1>Hello World</h1>
      <TabButton type="Submit">
        <h2>This is Children</h2>
      </TabButton>
    </>
  );
}

export default App;
