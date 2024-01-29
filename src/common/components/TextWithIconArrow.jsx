import React from "react";
import { DownArrow } from "../icons/DownArrow";
import { RightArrow } from "../icons/RightArrow";

export const TextWithIconArrow = ({
  content,
  isDownArrow = false,
  isRightArrow = false,
  cls,
}) => {
  return (
    <div className={`text__icon-arrow ${cls}`}>
      <p>{content}</p>
      {isDownArrow && <DownArrow />}
      {isRightArrow && <RightArrow />}
    </div>
  );
};
