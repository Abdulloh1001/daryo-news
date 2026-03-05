import React from "react";
import Navbar from "./components/navbar";
import Header from "./components/header";

export default function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <Header />
    </div>
  );
}
