import React from "react";
import { Navbar } from "./Navbar";
import { Slider } from "./Slider";

export const ContainerNav = () => {
  return (
    <div className="container__nav">
      <Navbar />
      <Slider />
    </div>
  );
};
