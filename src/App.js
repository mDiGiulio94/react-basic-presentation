import "./App.css";
import React from "react";
import Header from "./components/Header";
import CoreConcepts from "./components/CoreConcepts";
import ExamplesComp from "./components/Examples";

function App() {

  return (
    <>
      <Header />
      <main>
          <CoreConcepts />
          <ExamplesComp />
      </main>
    </>
  );
}

export default App;
