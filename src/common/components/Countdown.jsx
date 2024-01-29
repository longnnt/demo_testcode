import React, { Fragment } from "react";
import { Colon } from "./Colon";

export const Countdown = ({ day, h, m, s }) => {
  return (
    <div className="countdown">
      {[day, h, m, s]?.map((count, index) => {
        return (
          <Fragment key={index}>
            <div className="countdown__element">{count}</div>
            {index !== 3 && <Colon />}
          </Fragment>
        );
      })}
    </div>
  );
};
