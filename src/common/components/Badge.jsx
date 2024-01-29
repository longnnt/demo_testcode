import React from "react";

export const Badge = ({ discountPercent = 0, isNew = false }) => {
  return (
    <div className={discountPercent ? "badge-discount" : "badge-new"}>
      {discountPercent !== 0 && `-${discountPercent}%`}
      {isNew && "New"}
    </div>
  );
};
