import React from "react";
import { CardBorder } from "./../../common/components/CardBorder";

const PAYMENT_LIST = [
  {
    id: 1,
    imgUrl: "./visa.png",
  },
  {
    id: 2,
    imgUrl: "./mastercard.png",
  },
  {
    id: 3,
    imgUrl: "./discover.png",
  },
  {
    id: 4,
    imgUrl: "./western.png",
  },
  {
    id: 5,
    imgUrl: "./amex.png",
  },
  {
    id: 6,
    imgUrl: "./cirrus.png",
  },
  {
    id: 7,
    imgUrl: "./paypal.png",
  },
];

export const FooterInfo = () => {
  return (
    <div className="footer__info">
      <div className="footer__info-text">
        <p>Copyright © </p>
        <p>Uminex</p>
        <p>all rights reserved. Powered by </p>
        <p>Blueskytechco.</p>
      </div>
      <div className="footer__info-payment">
        <p>Payment Method:</p>
        {PAYMENT_LIST?.map((payment) => (
          <CardBorder imgUrl={payment?.imgUrl} key={payment?.id} />
        ))}
      </div>
    </div>
  );
};
