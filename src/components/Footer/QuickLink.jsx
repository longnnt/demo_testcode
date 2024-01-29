import React from "react";

const QUICK_LINK_LIST = ["Store location", "orders tracking", "FAQs"];

export const QuickLink = () => {
  return (
    <div className="quick__link">
      <h2>quick links</h2>
      {QUICK_LINK_LIST?.map((item, index) => (
        <p className="quick__link-text" key={index}>
          {item}
        </p>
      ))}
    </div>
  );
};
