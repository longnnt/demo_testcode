import React from "react";
import { LeftArrowSlider } from "./../../common/icons/LeftArrowSlider";
import { RightArrowSlider } from "./../../common/icons/RightArrowSlider";
import { ExtraSliderItem } from "./ExtraSliderItem";

const EXTRA_SLIDER = [
  {
    id: 1,
    imgUrl: "./extra-1.png",
    heading1: "Treding",
    heading2: "New Phone Pro",
    desc: "Save 20% On Products",
  },
  {
    id: 2,
    imgUrl: "./extra-2.png",
    heading1: "Top Product ",
    heading2: "MateBook Pro 2022",
    desc: "Top Quality Products",
  },
  {
    id: 3,
    imgUrl: "./extra-3.png",
    heading1: "iPad Pro",
    heading2: "Up To 20% Off",
    desc: "20 Days Return Products",
  },
];

export const Slider = () => {
  return (
    <div className="slider">
      <div className="slider__container">
        <div className="slider__content">
          <p>Gamepad console</p>
          <div>
            Today’s Offer Skin <span>Gamepad</span> 2022
          </div>
          <button className="slider__content-btn">Shop now</button>
        </div>
        <img src="./slider-bg.png" alt="" />
        <button className="slider__content-btn-slide btn-prev">
          <LeftArrowSlider />
        </button>
        <button className="slider__content-btn-slide btn-next">
          <RightArrowSlider />
        </button>
        <div className="slider__ratio">
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
        </div>
      </div>
      <div className="slider__extra">
        {EXTRA_SLIDER?.map((item) => (
          <ExtraSliderItem content={item} key={item?.id} />
        ))}
      </div>
    </div>
  );
};
