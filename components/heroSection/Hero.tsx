import React from "react";
import Image from "next/image";
import Navbar from "../Nav/Navbar";
import BreakSection from "../BreackSection/BreakSection";

const Hero = () => {
  return (
    <div
      className=" h-screen w-full bg-cover bg-center  sm:w-full sm:bg-cover    text-white"
      style={{ backgroundImage: "url('/banner.png') " }}
    >
      <Navbar />
      <div className="flex justify-center items-center space-y-3 flex-col my-15 md:p-3 mx-8  md:mx-50 md:my-20  md:gap-5  ">
        <div className="flex gap-3   border-[#FFFFFF26]  border rounded-full md:px-4 sm:px-9  py-4    bg-linear-to-r from-[#FF541F21] to-[#ff531f00]">
          <div className= "">
            <Image className="px-3"
              src="/Container.png"
              alt="Hero Image"
              width={120}
              height={120}
            />
          </div>
          <div >
            <Image src="/star.png" alt="Hero Text" width={80} height={40} />
            <p className="text-xs md:text-sm px-2">115+ happy clients</p>
          </div>
        </div>
        <div>
          <h1 className=" text-6xl my-8 md:my-2  lg:text-8xl text-center  font-semibold">
            Automate <span className="text-[#FF541F]">Intelligence. </span>
            <br /> Acclerate Growth.
          </h1>
        </div>
        <div>
          <p className="text-[#FFFFFFB2]  md:mx-65  text-center">
            Our AI-powered SaaS platform empowers businesses to streamline
            operations, automate repetitive tasks, and make smarter, data-driven
            decisions—all from one intuitive dashboard.
          </p>
        </div>

        <div>
          <button className="  mx-3 bg-[#FF541F] px-6 py-2 rounded font-semibold text-white hover:opacity-90 transition">
            {" "}
            Get Started
          </button>
          <button className=" border-[#FCFCFC3B] border bg-[#201f1fdb] px-6 py-2 rounded font-semibold text-white hover:opacity-90 transition ">
            See Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
