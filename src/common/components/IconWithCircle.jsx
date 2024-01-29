import React from "react";

export const IconWithCircle = ({ children, count = 0 }) => {
  return (
    <div className="icon__with-circle">
      {children}
      <div className="circle">{count}</div>
    </div>
  );
};
