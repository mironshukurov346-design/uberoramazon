import React from "react";
import Navbar from "./components/Navbar";
import Backend from "./components/Backend";
import Detail from "./Detail";
import { Route, Routes } from "react-router-dom";

export default function App() {
  return (
    <div>

            <Navbar />

   
      <Routes>
        <Route path="/about/:id" element={<Detail />} />
        <Route path="/" element={<Backend />} />
      </Routes>


    </div>
  );
}
