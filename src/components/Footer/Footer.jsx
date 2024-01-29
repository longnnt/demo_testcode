import React from "react";
import { AboutTheStore } from "./AboutTheStore";
import { Infomation } from "./Infomation";
import { QuickLink } from "./QuickLink";
import { SignUpToNewLetter } from "./SignUpToNewLetter";

export const Footer = () => {
  return (
    <div className="footer">
      <AboutTheStore />
      <Infomation />
      <QuickLink />
      <SignUpToNewLetter />
    </div>
  );
};
