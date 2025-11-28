import React from "react";
import Image from "next/image";
const FeaturesCard = () => {
  return (
    <section className="bg-black  text-white py-16  lg:px-8">
      <div className="flex justify-between items-center  mx-20 md:mx-50   py-30">
        <div>
          <h2 className="text-5xl font-bold   text-white">
            Designed for Designers. <br />
            Powered by <span className="text-[#FF541F]">AI.</span>{" "}
          </h2>
          <p className="text-white">
            Unlock the full potential of your creativity with our AI-powered
            design assistant.<br></br> Explore new dimensions of desig
          </p>{" "}
        </div>
        <div className="mx-40">
          <Image src="/blok.png" alt="" width={170} height={100} />
        </div>
      </div>
      <div className="max-w-7xl mx-auto ">
        <div className="grid md:grid-cols-3  grid-cols-1 gap-8 mx-35">
          <div className="  border rounded-3xl p-2 md:w-80 w-40  ">
            <div className="flex  ">
              <p className="text-sm p-3 hidden md:block">
                Skip the blank canvas and spark creativity instantly. Our AI
                generates high-quality, on-brand design concepts within seconds
              </p>
              <Image
                className="w-15 h-15"
                src="/Background.png"
                alt=""
                width={150}
                height={30}
              ></Image>
            </div>

            <h1 className="text-2xl mt-2 mx-2  pb-2  font-semibold">
              Instant Ideation
            </h1>
          </div>
          <div className="  border rounded-3xl col-span-2 md:w-165 w-40  ">
            <div className="flex p-2">
              <p className="text-sm hidden md:block p-4">
                No two creators are the same, and neither are their styles. Our
                AI learns from your inputs, understands your aesthetic
                preferences, and fine-tunes every design
              </p>
              <Image
                className="w-15 h-15"
                src="/Background.png"
                alt=""
                width={70}
                height={30}
              ></Image>
            </div>

            <h1 className="md:text-2xl text-xl mt-3 mb-3 px-7 font-semibold">
              Smart Adaptability
            </h1>
          </div>
          <div className="  border rounded-3xl col-span-2  md:w-165 w-40 ">
            <div className="flex p-2">
              <p className="text-sm p-4 hidden md:block">
                Design once, export anywhere. Whether you need high-res graphics
                for print, responsive visuals for the web, mobile-optimized
                assets.
              </p>
              <Image
                className="w-15 h-15"
                src="/Background.png"
                alt=""
                width={70}
                height={30}
              ></Image>
            </div>

            <h1 className="text-2xl mt-3 px-7  mb-3 font-semibold">
              Multi-Format Export
            </h1>
          </div>
          <div className="  border rounded-3xl p-2  md:w-80 w-40  ">
            <div className="flex  ">
              <p className="text-sm hidden md:block p-3">
                Say goodbye to repetitive tweaks and endless back-and-forths. With intuitive prompt-based editing
              </p>
              <Image
                className="w-15 h-15"
                src="/Background.png"
                alt=""
                width={150}
                height={30}
              ></Image>
            </div>

            <h1 className="text-2xl mt-2 mx-2  pb-2  font-semibold">
             Seamless Revisions
            </h1>
          </div>
          <div></div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesCard;
