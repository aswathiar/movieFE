import { useState } from "react";

import "./App.css";
import React from "react";
import { Routes, Route } from "react-router-dom";

import Add from "./components/Add";
import View from "./components/View";
import Edit from "./components/Edit";

function App() {
 

  return (
    <>
      
        <Routes>
          <Route path="/" element={<Add />} />
          <Route path="/movies" element={<View />} />
          <Route path="/edit/:id" element={<Edit />} />
        </Routes>
     
      
    </>
  );
}

export default App;
