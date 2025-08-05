import React, { Suspense } from "react";
import Table from "../TableBody/Table";


const Auction = () => {
  
  return (
    <div className="px-25 py-10 font">
      <h1 className="text-3xl text text-center pt-10">
        <span className="letter letter-3">A</span>
        <span className="letter letter-2">C</span>
        <span className="letter letter-1">T</span>
        <span className="letter letter-1">I</span>
        <span className="letter letter-3">V</span>
        <span className="letter letter-3">E</span>
        {""}
        <span>___</span>
        <span className="letter letter-1">A</span>
        <span className="letter letter-1">U</span>
        <span className="letter letter-3">C</span>
        <span className="letter letter-4">T</span>
        <span className="letter letter-1">I</span>
        <span className="letter letter-1">O</span>
        <span className="letter letter-1">N</span>
      </h1>
      <p className="text-center p-5">Discover and bid on extraordinary items</p>

      <div className="flex py-20">
        
        <div className="overflow-x-auto flex-1">
          <Table></Table>
        </div>
      </div>
    </div>
  );
};

export default Auction;
