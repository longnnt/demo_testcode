import React from "react";

const INFORMATION_LIST = [
  "Blog us",
  "About us",
  "Delivery Information",
  "Privacy Policy",
  "Feedback",
];

export const Infomation = () => {
  return (
    <div className="infomation">
      <h2>infomation</h2>
      {INFORMATION_LIST?.map((info, index) => (
        <p
          className={`infomation__text ${index === 1 && "active"}`}
          key={index}
        >
          {info}
        </p>
      ))}
    </div>
  );
};
