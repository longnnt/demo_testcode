import React from "react";
import { TextWithIconArrow } from "./../../common/components/TextWithIconArrow";

const NAVBAR_LIST = [
  "Computer & Desktop",
  "Laptop & Ipad",
  "Cameras & Photos",
  "Smart Phones & Tablets",
  "Home & Kitchen",
  "TV & Audios",
  "Health & Beauty",
  "Watches & Eyewear",
  "Top Deals",
  "Top Selling Products",
  "Top Featured Products",
];

export const Navbar = () => {
  return (
    <ul className="navbar">
      {NAVBAR_LIST?.map((item, index) => (
        <TextWithIconArrow
          isRightArrow={
            index !== 4 &&
            index !== 6 &&
            index !== 8 &&
            index !== 9 &&
            index !== 10 &&
            true
          }
          content={item}
          key={index}
        />
      ))}
    </ul>
  );
};
