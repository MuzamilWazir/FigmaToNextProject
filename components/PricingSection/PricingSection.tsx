"use client";

import React, { useState } from "react";
import Image from "next/image";
import Cards from "./Cards";
const PricingSection = () => {
  const [amount, setAmount] = useState(false);
  return (
    <div className="bg-black mt-130 md:mt-12 text-white max-w-5xl mx-auto" >
      <div className="md:mx-40 mx-4">
        <h1 className=" md:text-6xl text-4xl font-bold flex items-center justify-center  md:text-center my-5  ">
          Choose the Plan <br />
          That’s Right for You
        </h1>
        <p className="text-center">
          Giving you access to essential features and over 1,000 creative tools.
          Upgrade to the Pro Plan to unlock powerful AI capabilities, cloud
          syncing, and a whole new level of creative freedom.
        </p>
      </div>
      <div className="flex  justify-between items-center  border-[#FFFFFF1A] border rounded-full w-70 h-15 mx-auto my-4  p-9">
        <button
          onClick={() => setAmount(!amount)}
          className={`${
            amount ? "bg-[#FFFFFF33] rounded-full" : ""
          }  p-4 w-30 `}
        >
          Monthly
        </button>
        <button
          onClick={() => setAmount(!amount)}
          className={`${amount ? "" : "bg-[#FFFFFF33] rounded-full"} p-4 w-30 `}
        >
          Yearly
        </button>
      </div>
      <div>
        <Cards/>
      </div>

    </div>
  );
};

export default PricingSection;
