import React from "react";
import Image from "next/image";

const GridStructure = () => {
  return (
    <div
      className=" h-screen w-full bg-cover bg-center   text-white"
      style={{ backgroundImage: "url('/Dots.png')" }}
    >
      <div className="grid  md:grid-cols-4 grid-cols-1  md:grid-rows-2 grid-rows-4  my-10  mx-8 md:mx-30 md:gap-0 gap-10 ">
        <div className="col-start-1 row-start-1  flex flex-col justify-center items-start gap-3  ">
          <h1 className="text-6xl font-bold ">2014</h1>
          <div className="w-45">
            {" "}
            <h6 className="font-bold ">Year Of establishment</h6>
            <p>more than 10+ years in this flied</p>
          </div>

          <div className="relative top-0 left-0 ">
            <Image
              src="/1.png"
              width={40}
              height={10}
              alt="grid1"
              className="relative  top-8"
            />
            <Image
              src="/2.png"
              width={40}
              height={10}
              alt="grid1"
              className="absolute top-8 left-6"
            />
            <Image
              src="/3.png"
              width={40}
              height={10}
              alt="grid1"
              className="absolute top-8 left-12 z-10"
            />
            <div className="top-0 left-17 absolute h-100 w-90 ">
              {" "}
              <Image src="/decor1.png" width={170} height={10} alt="grid1" />
            </div>
          </div>
        </div>

        <div className=" col-start-1 md:col-start-2 row-start-2 md:row-start-2  flex flex-col justify-center items-start gap-3 ">
          <h1 className="text-6xl font-bold">304</h1>
          <div className="w-45">
            {" "}
            <h6 className="font-bold ">Projects are launched</h6>
            <p>a lot of projects are done</p>
          </div>

          <div className="relative ">
            <Image
              src="/b1.png"
              width={40}
              height={10}
              alt="grid1"
              className="relative  top-1"
            />
            <Image
              src="/b2.png"
              width={40}
              height={10}
              alt="grid1"
              className="absolute top-1 left-4"
            />
            <Image
              src="/b3.png"
              width={40}
              height={10}
              alt="grid1"
              className="absolute top-1 left-10 z-10"
            />
            <div className="top-0 left-20 absolute h-100 w-90 ">
              {" "}
              <Image src="/decor2.png" width={170} height={10} alt="grid1" />
            </div>
          </div>
        </div>

        <div className=" col-start-1 md:col-start-3 md:row-start-1 row-start-3 flex flex-col justify-center items-start gap-3 ">
          <h1 className="text-6xl font-bold">189</h1>
          <div className="w-45">
            {" "}
            <h6 className="font-bold ">clients are statisfied</h6>
            <p>These people love us</p>
          </div>

          <div className="relative top-0 left-0 ">
            <Image
              src="/p1.png"
              width={40}
              height={10}
              alt="grid1"
              className="relative  top-8"
            />
            <Image
              src="/p2.png"
              width={40}
              height={10}
              alt="grid1"
              className="absolute top-8 left-6"
            />
            <Image
              src="/p3.png"
              width={40}
              height={10}
              alt="grid1"
              className="absolute top-8 left-12 z-10"
            />
            <div className="top-0 left-20 absolute h-100 w-90 ">
              {" "}
              <Image src="/decor1.png" width={170} height={10} alt="grid1" />
            </div>
          </div>
        </div>

        <div className="col-start-1 md:col-start-4 row-start-4 md:row-start-2 flex flex-col justify-center items-start gap-3 ">
          <h1 className="text-6xl font-bold">12</h1>
          <div className="w-45">
            {" "}
            <h6 className="font-bold ">Projects in work</h6>
            <p>What we do right now</p>
          </div>

          <div className="relative ">
            <Image
              src="/b1.png"
              width={40}
              height={10}
              alt="grid1"
              className="relative  top-1"
            />
            <Image
              src="/b2.png"
              width={40}
              height={10}
              alt="grid1"
              className="absolute top-1 left-4"
            />
            <Image
              src="/b3.png"
              width={40}
              height={10}
              alt="grid1"
              className="absolute top-1 left-10 z-10"
            />
            <div className="top-0 left-20 absolute h-100 w-90 ">
              {" "}
              <Image src="/decor2.png" width={170} height={10} alt="grid1" />
            </div>
          </div>
        </div>
      </div>

      <div className="flex  justify-center items-center">
        <button className="  mx-3 bg-[#FF541F] px-6 py-2 rounded font-semibold text-white hover:opacity-90 transition">
          Get Started
        </button>
        <p>Slots are avaliable </p>

        <Image src="/Ellipse_14.png"  className="mx-3" alt="" width={10} height={30}></Image>
      </div>
    </div>
  );
};

export default GridStructure;
