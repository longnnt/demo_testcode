import React from "react";
import { ProductCard } from "./ProductCard";
import { TodayOffer } from "./TodayOffer";

const FIRST_HALF_LIST = [
  {
    id: 1,
    content: "Apple iPhone 12 Pro Max 128GB - Unlocked",
    imgUrl: "./bg-1.png",
    price: 128,
    priceDrop: 12,
    isNew: false,
    quantity: 82,
    discountPercent: 20,
    sold: "",
  },
  {
    id: 2,
    content: "Apple Watch Aluminum Case Pride Edition",
    imgUrl: "./bg-2.png",
    price: 1028,
    priceDrop: 0,
    isNew: false,
    quantity: 2,
    discountPercent: 0,
    sold: "",
  },
  {
    id: 3,
    content: "Apple iPhone 12 Pro Max 128GB - Unlocked",
    imgUrl: "./bg-3.png",
    price: 128,
    priceDrop: 12,
    isNew: false,
    quantity: 82,
    discountPercent: 0,
    sold: "",
  },
  {
    id: 4,
    content: "Apple Watch Aluminum Case Pride Edition",
    imgUrl: "./bg-4.png",
    price: 1028,
    priceDrop: 0,
    isNew: true,
    quantity: 2,
    discountPercent: 0,
    sold: "",
  },
];
const LEFT_HALF_LIST = [
  {
    id: 5,
    content: "Apple iPhone 12 Pro Max 128GB - Unlocked",
    imgUrl: "./bg-5.png",
    price: 289,
    priceDrop: 0,
    isNew: false,
    quantity: 82,
    discountPercent: 0,
    sold: "",
  },
  {
    id: 6,
    content: "Apple Watch Aluminum Case Pride Edition",
    imgUrl: "./bg-6.png",
    price: 128,
    priceDrop: 12,
    isNew: false,
    quantity: 2,
    discountPercent: 20,
    sold: "",
  },
  {
    id: 7,
    content: "Apple iPhone 12 Pro Max 128GB - Unlocked",
    imgUrl: "./bg-7.png",
    price: 128,
    priceDrop: 12,
    isNew: false,
    quantity: 82,
    discountPercent: 20,
    sold: "",
  },
  {
    id: 8,
    content: "Apple Watch Aluminum Case Pride Edition",
    imgUrl: "./bg-8.png",
    price: 1028,
    priceDrop: 0,
    isNew: true,
    quantity: 2,
    discountPercent: 0,
    sold: "",
  },
];

export const ListProduct = () => {
  return (
    <div className="list__products">
      <div className="list__products-first-half">
        {FIRST_HALF_LIST.map((product) => (
          <ProductCard product={product} key={product?.id} />
        ))}
      </div>
      <div className="list__products-middle">
        <TodayOffer />
      </div>
      <div className="list__products-left-half">
        {LEFT_HALF_LIST.map((product) => (
          <ProductCard product={product} key={product?.id} />
        ))}
      </div>
    </div>
  );
};
