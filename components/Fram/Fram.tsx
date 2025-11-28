import React from "react";
import Image from "next/image";

const Fram = () => {
  return (
    <div className="flex items-center justify-center my-40 p-10  max-w-7xl  mx-auto  bg-black text-white">
      <div className="border rounded-4xl w-250 h-60 " style={{ backgroundImage: "url('/Fram.png')" }}>
        {" "}
        <h1 className="text-4xl md:text-5xl font-bold text-center  pt-8">
          Ready to Design Smarter?
        </h1>
        <p className="text-center text-xl my-3  mx-30  md:block hidden">
          Whether you're a freelancer, a team, or a growing agency—our tools
          adapt to your workflow. Design faster. Deliver better.
        </p>
        <div className="flex items-center justify-center  ">
          <button className=" bg-[#FF541F] p-3 m-4 pl-3 rounded font-semibold text-white hover:opacity-90 transition flex">
            <p>Get Started</p>
            <Image
              src="/right.png"
              className="mx-2"
              alt=""
              width={20}
              height={20}
            ></Image>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Fram;
