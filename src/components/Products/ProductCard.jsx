import React from "react";
import { IconRating } from "../../common/icons/IconRating";
import { Badge } from "../../common/components/Badge";
import { Capacity } from "../../common/components/Capacity";

export const ProductCard = ({ product }) => {
  const {
    discountPercent,
    content,
    ratingCount,
    price,
    priceDrop,
    isNew,
    imgUrl,
    quantity,
  } = product;
  return (
    <div className="product__card">
      <div className="product__card-has-img">
        <img src={imgUrl} alt="" className="product__card-img" />
        {/* discount or new */}
        {/* Badge */}
        {(discountPercent || isNew) && (
          <Badge discountPercent={discountPercent} isNew={isNew} />
        )}
      </div>
      <p>{content}</p>
      {/* Rating Icon and Rating Count*/}
      <div className="product__rating">
        <IconRating />
        <p>({68 || ratingCount})</p>
      </div>
      {/* Price and price drop*/}
      <div className="product__price">
        <p className={(discountPercent !== 0 && "product__price-sale") || ""}>
          ${price}.00
        </p>
        {discountPercent !== 0 && (
          <p className="product__price-drop">${priceDrop}.00</p>
        )}
      </div>
      {/* Information */}
      <div className="product__info">
        <Capacity capacity={quantity} />
      </div>
    </div>
  );
};
