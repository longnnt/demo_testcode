import React from "react";
import { Logo } from "./../../common/icons/Logo";
import { TextWithIconArrow } from "../../common/components/TextWithIconArrow";
import { IconAccount } from "../../common/icons/IconAccount";
import { IconHeart } from "../../common/icons/IconHeart";
import { IconCart } from "../../common/icons/IconCart";
import { IconWithCircle } from "../../common/components/IconWithCircle";

export const MiddleHeader = () => {
  return (
    <div className="mid__header">
      <Logo />
      <div className="mid__header-search" style={{ width: "782px" }}>
        <div className="middle__header-left">
          <div className="mid__header-option">
            <TextWithIconArrow
              isDownArrow
              content={"All Categories"}
              cls={"gap-26"}
            />
            <div className="divider-15"></div>
          </div>
          <input
            type="text"
            className="mid__header-search-input"
            placeholder="Search in 200+ products..."
          />
        </div>
        <button className="mid__header-btn">Search</button>
      </div>
      {/* Sign in - Sign up - Cart - Favourite */}
      <div className="middle__info">
        <div className="middle__info-auth">
          <IconAccount />
          <div className="middle__info-auth-text">
            <p>Login</p>
            <p>Account</p>
          </div>
        </div>
        <IconWithCircle count={2}>
          <IconHeart />
        </IconWithCircle>
        <div className="middle__info-cart">
          <IconWithCircle count={2}>
            <IconCart />
          </IconWithCircle>
          <div className="middle__info-cart-text">
            <p>your cart</p>
            <p>$280.00</p>
          </div>
        </div>
      </div>
    </div>
  );
};
