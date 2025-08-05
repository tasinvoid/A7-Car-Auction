import React from "react";
const Footer = () => {
  return (
    <div className="flex items-center justify-center pt-15">
      <div className="flex flex-col gap-5">
        <div className="flex items-center justify-center">
          <p className="text-3xl font-bold text-red-500">
            Auction<span className="text-white">Gallery</span>
          </p>
        </div>

        <div className="flex gap-5 items-center justify-center text-lg font">
          <p>Bid.</p>
          <p>Win.</p>
          <p>Own.</p>
        </div>
        <div className="flex gap-5 items-center justify-center">
          <p>Home</p>
          <p>Auctions</p>
          <p>Categories</p>
          <p>How to works</p>
        </div>
        <div className="flex gap-5 items-center justify-center">
          <p>©2025AuctionHub. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
};

export default Footer;
