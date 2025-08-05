import "./TableItems.css";
import { useState } from "react";


const TableItems = ({ tableData, handleArrayOfClickedBtns ,notify}) => {
  const [clickedBtn, setClickedBtn] = useState(false);
  function handleBuyNow() {
    setClickedBtn(!clickedBtn);
  }
  

  const [isDisabled, setIsDisabled] = useState(false);

  return (
    <tr key={tableData.id} className="border-b-gray-500">
      <td>
        <div className="flex items-center gap-5">
          <div className="avatar">
            <div className="mask mask-squircle h-20 w-20">
              <img src={tableData.img} alt="Avatar Tailwind CSS Component" />
            </div>
          </div>
          <div>
            <div className="font-bold text-lg">{tableData.name}</div>
            <div className="text-xs opacity-50 w-90">
              {tableData.description}
            </div>
          </div>
        </div>
      </td>
      <td>{tableData.current_bid}</td>
      <td>{tableData.time_left}</td>
      <th>
       
        <button
          onClick={() => {
            handleBuyNow(), handleArrayOfClickedBtns(tableData);
            setIsDisabled(true), notify();
          }}
          disabled={isDisabled}
          className={` text-2xl ${
            isDisabled ? "cursor-not-allowed disabled" : ""
          }`}
        >
          {clickedBtn ? (
            <i className="fa-solid fa-heart text-red-400 "></i>
          ) : (
            <i className="fa-solid fa-heart"></i>
          )}
        </button>
      </th>
    </tr>
  );
};

export default TableItems;
