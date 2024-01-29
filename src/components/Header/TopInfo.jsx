import React from "react";
import { TextWithIconArrow } from "../../common/components/TextWithIconArrow";

export const TopInfo = () => {
  return (
    <div className="top__info">
      <div className="top__info-left">
        <p>You are a student and students get 20% discount.</p>
        <p>Learn more</p>
      </div>
      <div className="top__info-right">
        <ul>
          <li>Store locator</li>
          <li>Order tracking</li>
          <li>FAQs</li>
          <div className="divider-14"></div>
        </ul>
        <div className="top__info-language">
          <TextWithIconArrow isDownArrow={true} content={"English"} />
          <TextWithIconArrow isDownArrow={true} content={"USD"} />
        </div>
      </div>
    </div>
  );
};
