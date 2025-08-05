import React from "react";

const FavoriteItem = ({ storedItem, removeFromFavorite }) => {
  return (
    <div
      className="flex gap-5 py-5  border-b justify-between
    "
    >
      <img src={storedItem.img} className="w-25 h-20 rounded-2xl" alt="" />
      <div className="flex gap-5 flex-col">
        <p className="letter text-xl">{storedItem.title}</p>
        <div className="flex gap-5">
          <p>Price:${storedItem.current_bid}</p>
          <p>Bids:{storedItem.bidsCount}</p>
        </div>
      </div>
      <button onClick={() => removeFromFavorite(storedItem)}>x</button>
    </div>
  );
};

export default FavoriteItem;
