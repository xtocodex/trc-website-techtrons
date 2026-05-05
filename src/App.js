import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./components/HomePage";
import Gallery from "./components/Gallery";
import ProjectsShowcase from "./components/ProjectsShowcase";
import JoinForm from "./components/JoinForm";

function App() {
  return (
    <div className="App">
<BrowserRouter basename="/Trc-Website">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/projects" element={<ProjectsShowcase />} />
          <Route path="/join-form" element={<JoinForm />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;