import React from "react";

export const ExtraSliderItem = ({ content }) => {
  const { imgUrl, heading1, heading2, desc } = content;
  return (
    <div className="extra__slider-item">
      <img src={imgUrl} alt="" className="extra__slider-img" />
      <div className="extra__slider-text">
        <h2>{heading1}</h2>
        <h2>{heading2}</h2>
        <p>{desc}</p>
      </div>
    </div>
  );
};
