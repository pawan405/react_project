import React from "react";

import "./index.css";

import Section1 from "./components/Section1/Section1";
import Section2 from "./components/Section2/Section2";
import Navbar from "./components/Section1/Navbar";
import Page1Content from "./components/Section1/Page1Content";
const App = () => {
  const users = [
    {
      img: "https://images.unsplash.com/photo-1606942790567-5783bab8d944?q=80&w=1888&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      intro: "",
      tag: "satisfied",
    },
    {
      img: "https://images.unsplash.com/photo-1625231334168-35067f8853ed?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bXVzdGFuZ3xlbnwwfHwwfHx8MA%3D%3D",
      intro: "",
      tag: "super hit",
    },
    {
      img: "https://images.unsplash.com/photo-1617531653635-4b0e357c091b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGJtd3xlbnwwfHwwfHx8MA%3D%3D",
      intro: "",
      tag: "sexy",
    },
    
  ];
  return (
    <div>
      <Section1 users={users}/>
      <Section2/>
    </div>
  );
};

export default App;
