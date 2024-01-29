import React from "react";
import { Bar } from "./../../common/icons/Bar";
import { TextWithIconArrow } from "../../common/components/TextWithIconArrow";
import { Sale } from "./../../common/icons/Sale";

const NAVBAR_HEADER = [
  "Home",
  "Shop",
  "Product",
  "Page",
  "Blog",
  "Contact Us",
  "Buy Umimex!",
];

export const BotHeader = () => {
  return (
    <div className="bot__header">
      <div className="bot__header-catalog">
        <Bar />
        <span>Browse all categories</span>
        <div className="divider-19"></div>
      </div>
      <ul className="bot__header-list">
        {NAVBAR_HEADER?.map((item, index) => (
          <TextWithIconArrow
            isDownArrow={index !== 5 && index !== 6 && true}
            content={item}
            key={index}
          />
        ))}
      </ul>
      <div className="bot__header-sale">
        <Sale />
        <span>Sale $20 Off Your First Order.</span>
      </div>
    </div>
  );
};
