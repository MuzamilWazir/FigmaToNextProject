import React from "react";
import Image from "next/image";

const Cards = () => {
  return (
    <div className="flex my-30 flex-wrap md:flex-nowrap mx-8 md:mx-0 ">
      <div className="my-10 bg-[#1B1B1C] p-10 rounded-2xl w-90 ">
        <div>
          <h6 className="text-xl my-6">Free</h6>
          <p>Everything you need to supercharge your productivity.</p>
          <p className="my-5">
            {" "}
            <span className="font-bold text-2xl">$0</span> /month
          </p>
        </div>
        <Image src="/Separator.png" alt="" width={1300} height={20} />
        <div className="my-6">
          <h6 className="my-7">What’s included</h6>
          <ul className="space-y-5">
            <li className="flex">
              {" "}
              <Image src="/tick-circle.png" alt="" width={25} height={10} />
              <p className="mx-2">20 design generations/month</p>
            </li>
            <li className="flex">
              {" "}
              <Image src="/tick-circle.png" alt="" width={25} height={10} />
              <p className="mx-2">Low-res downloads</p>
            </li>
            <li className="flex">
              {" "}
              <Image src="/tick-circle.png" alt="" width={25} height={10} />
              <p className="mx-2">basic style presets</p>
            </li>
            <li className="flex">
              {" "}
              <Image src="/tick-circle.png" alt="" width={25} height={10} />
              <p className="mx-2"> limited customization optoins</p>
            </li>
          </ul>
        </div>

        <div className=" w-50 mx-10">
          {" "}
          <button className=" flex justify-center items-center mx-3 bg-[#FF541F] px-6 py-2 rounded font-semibold text-white hover:opacity-90 transition">
            <p>Subscribe </p>{" "}
            <Image src="/right.png" alt="" width={20} height={20}></Image>
          </button>
        </div>
      </div>

      <div className="bg-[#1B1B1C] p-10 rounded-2xl w-90 border-[#FF541F] border-4  ">
        <div>
          <h6 className="text-xl my-6 text-[#FF541F]">Pro</h6>
          <p>Everything you need to supercharge your productivity.</p>
          <p className="my-5">
            {" "}
            <span className="font-bold text-2xl">$17</span> /month
            <span className="bg-[#FF541F] rounded-3xl mx-4">-20%</span>{" "}
          </p>
        </div>
        <Image src="/Separator.png" alt="" width={1300} height={20} />
        <div className="my-6">
          <h6 className="my-7">What’s included</h6>
          <ul className="space-y-5">
            <li className="flex">
              {" "}
              <Image src="/tick-circle.png" alt="" width={25} height={10} />
              <p className="mx-2">20 design generations/month</p>
            </li>
            <li className="flex">
              {" "}
              <Image src="/tick-circle.png" alt="" width={25} height={10} />
              <p className="mx-2">Low-res downloads</p>
            </li>
            <li className="flex">
              {" "}
              <Image src="/tick-circle.png" alt="" width={25} height={10} />
              <p className="mx-2">basic style presets</p>
            </li>
            <li className="flex">
              {" "}
              <Image src="/tick-circle.png" alt="" width={25} height={10} />
              <p className="mx-2"> limited customization optoins</p>
            </li>
          </ul>
        </div>

        <div className=" w-50 mx-10 ">
          {" "}
          <button className=" flex justify-center items-center mx-3 bg-[#FF541F] px-6 py-2 rounded font-semibold text-white hover:opacity-90 transition">
            <p>Subscribe </p>{" "}
            <Image src="/right.png" alt="" width={20} height={20}></Image>
          </button>
        </div>
      </div>

      <div className=" my-10 bg-[#1B1B1C] p-10 rounded-2xl w-90">
        <div>
          <h6 className="text-xl my-6">Free</h6>
          <p>Everything you need to supercharge your productivity.</p>
          <p className="my-5">
            {" "}
            <span className="font-bold text-2xl">$0</span> /month
          </p>
        </div>
        <Image src="/Separator.png" alt="" width={1300} height={20} />
        <div className="my-6">
          <h6 className="my-7">What’s included</h6>
          <ul className="space-y-5">
            <li className="flex">
              {" "}
              <Image src="/tick-circle.png" alt="" width={25} height={10} />
              <p className="mx-2">20 design generations/month</p>
            </li>
            <li className="flex">
              {" "}
              <Image src="/tick-circle.png" alt="" width={25} height={10} />
              <p className="mx-2">Low-res downloads</p>
            </li>
            <li className="flex">
              {" "}
              <Image src="/tick-circle.png" alt="" width={25} height={10} />
              <p className="mx-2">basic style presets</p>
            </li>
            <li className="flex">
              {" "}
              <Image src="/tick-circle.png" alt="" width={25} height={10} />
              <p className="mx-2"> limited customization optoins</p>
            </li>
          </ul>
        </div>

        <div className=" w-50 mx-10">
          {" "}
          <button className=" flex justify-center items-center mx-3 bg-[#FF541F] px-6 py-2 rounded font-semibold text-white hover:opacity-90 transition">
            <p>Subscribe </p>{" "}
            <Image src="/right.png" alt="" width={20} height={20}></Image>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cards;
