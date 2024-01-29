import React from "react";
import { Badge } from "../../common/components/Badge";
import { IconRating } from "../../common/icons/IconRating";
import { Capacity } from "../../common/components/Capacity";
import { Countdown } from "../../common/components/Countdown";

export const TodayOffer = ({
  isNew = false,
  content,
  ratingCount,
  price,
  priceDrop,
  sold,
  quantity,
  discountPercent,
}) => {
  return (
    <div className="product__card today-offer">
      <h2 className="product__card-heading">Today's offer</h2>
      <div className="product__card-has-img today-offer">
        <img
          src="./today-offer.png"
          alt=""
          className="product__card-img-today--offer"
        />
        {(discountPercent || isNew) && (
          <Badge discountPercent={discountPercent} />
        )}
      </div>
      <p>{"Apple iPhone 13 Pro Max 128GB Gold Fully Unlocked" || content}</p>
      <div className="product__rating">
        <IconRating />
        <p>{68 || ratingCount} reviews</p>
      </div>
      <div className="product__price">
        <p className={discountPercent && "product__price-sale"}>
          ${128 || price}.00
        </p>
        {discountPercent && (
          <p className="product__price-drop">${12 || priceDrop}.00</p>
        )}
      </div>
      <div className="product__countdown">
        <p>Hurry up! Offer ends in:</p>
        <Countdown day="826" h="29" m="20" s="08" />
        <div className="product__progress"></div>
        <div className="product__countdown-text">
          <p>Sold:</p>
          <p>
            {620 || sold}/{896 || quantity}
          </p>
          <p>products</p>
        </div>
      </div>
    </div>
  );
};
