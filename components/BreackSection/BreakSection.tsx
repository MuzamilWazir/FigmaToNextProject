import React from "react";
const statsData = [
  { label: "Clients", value: "120K +" },
  { label: "Projects", value: "150 +" },
  { label: "5-Star Reviews", value: "32K +" },
];

const BreakSection = () => {
  return (
    <div className="max-w-7xl  mx-auto  text-white bg-black ">
      <hr className="border-[#FFFFFF1A] border" />
      <div className="flex justify-between items-center ">
        {statsData.map((data, index) => (
          <div key={index} className="mx-3 px-2 lg:mx-40 my-15">
            <h3 className="text-[#FF541F] font-bold text-xl md:text-2xl  md:my-2">{data.label} </h3>
            <h1 className="text-white font-bold text-sm md:text-xl text-center">
              {data.value}
            </h1>
          </div>
        ))}
      </div>
      <hr className="border-[#FFFFFF1A] border" />
    </div>
  );
};

export default BreakSection;
