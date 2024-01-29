import React from "react";

export const SignUpToNewLetter = () => {
  return (
    <div className="new__letter">
      <h2>Sign up to Newsletter</h2>
      <p>
        Join 20.000+ subscribers and get a new discount coupon on every
        Saturday. Updates information on Sales and Offers.
      </p>
      <div className="new__letter-subcrible">
        <input
          type="text"
          className="new__letter-subcrible-text"
          placeholder="Your email address.."
        />
        <button className="new__letter-subcrible-btn">subcrible</button>
      </div>
      <p>Subscribe for Uminex and get 20% off your first purchase.</p>
    </div>
  );
};
