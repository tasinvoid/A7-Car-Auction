import React from "react";
import "./Banner.css";

const Banner = () => {
  return (
    <div className="bg relative font ">
      <div className=" absolute right-50 top-52 flex flex-col gap-5 text-container no-flip ">
        <h1 className="text-5xl/16 font-extrabold letter">
          Bid on Unique Items from <br /> Around the World
        </h1>
        <p className="text-[#f8f8f9">
          Discover rare collectibles, luxury goods, and vintage <br /> treasures
          in our curated auctions
        </p>
        <button className="bg-[#dc223f] h-10 w-50 rounded-2xl font-extrabold letter">
          Explore Auctions
        </button>
      </div>
    </div>
  );
};

export default Banner;
