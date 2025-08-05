import React, { Suspense, useEffect, useState } from "react";
import TableItems from "./TableItems";
import FavoriteItem from "../FavoriteItem/FavoriteItem";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
let total = 0;
const Table = () => {
  const [tableDatas, setTableDatas] = useState([]);
  useEffect(() => {
    fetch("cars.json")
      .then((res) => res.json())
      .then((data) => setTableDatas(data));
  }, []);
  const [arrayOfClickedBtns, setClickedBtn] = useState([]);
  function handleArrayOfClickedBtns(newClickedBtn) {
    let newArrayOfClickedBtns = [...arrayOfClickedBtns, newClickedBtn];
    setClickedBtn(newArrayOfClickedBtns);
    addAmount(newClickedBtn);
  }
  function addAmount(newClickedBtn) {
    total = total + newClickedBtn.current_bid;
    console.log(total);
  }
  function removeFromFavorite(toRemoveId) {
    const remainingItems = arrayOfClickedBtns.filter(
      (mark) => mark.id !== toRemoveId.id
    );
    setClickedBtn(remainingItems);
    total = total - toRemoveId.current_bid;
  }
  const notify = () => toast("Wow so easy!");

  return (
    <div className="flex">
      <ToastContainer
        position="top-center"
        autoClose={500}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />
      <Suspense fallback="LOADING...">
        <table className="table">
          <thead>
            <tr className="text-white text-xl">
              <th>Items</th>
              <th>Current Bid</th>
              <th>Time Left</th>
              <th>Bid Now</th>
            </tr>
          </thead>
          <tbody>
            {tableDatas.map((tableData) => (
              <TableItems
                key={tableData.id}
                tableData={tableData}
                handleArrayOfClickedBtns={handleArrayOfClickedBtns}
                notify={notify}
              ></TableItems>
            ))}
          </tbody>
        </table>
      </Suspense>
      <div className="w-[40%] h-fit bg-color rounded-2xl shadow-2xl p-8">
        <h1 className="letter font-semibold text-2xl text-center pb-5 ">
          Favorite Items <i className="fa-solid fa-heart text-red-400"></i>
        </h1>

        {arrayOfClickedBtns.length < 1 && (
          <div className="border-t  pb-5">
            <h1 className="text-xl text-center pt-5">No favorite yet</h1>
            <p className="text-xs text-gray-400 text-center py-5">
              Click the heart icon on any item to add it to your favorites
            </p>
          </div>
        )}
        {arrayOfClickedBtns &&
          arrayOfClickedBtns.map((storedItem, index) => (
            <FavoriteItem
              storedItem={storedItem}
              key={index}
              removeFromFavorite={removeFromFavorite}
            ></FavoriteItem>
          ))}
        <div className="flex justify-between border-t py-3 text-xl">
          <p>Total Bids Amount:</p>
          <p className="letter">${total}</p>
        </div>
      </div>
    </div>
  );
};

export default Table;
