import React from "react";
import Image from "next/image";

const Footer = () => {
  return (
    <div className="bg-[#FFFFFF0F]   ">
      {" "}
      <div className="grid md:grid-cols-4 sm:grid-col-2 gap-8 md:max-w-7xl mx-10 py-20 md:mx-auto text-white">
        <div>
          <h1 className="text-5xl font-bold mt-1">About Us</h1>
          <p className=" my-3 text-[#BCBCBC]">
            We’re a team of designers, engineers, and innovators building AI
            tools that empower anyone to turn imagination into stunning
            visuals—faster, smarter, and effortlessly
          </p>
        </div>
        <div className="text-[#BCBCBC] space-y-2">
          <h1 className="text-[#FF541F] text-xl">Useful Links</h1>
          <p>About</p>
          <p>Services</p>
          <p>Team</p>
          <p>Prices</p>
        </div>
        <div className="text-[#BCBCBC] space-y-2">
          {" "}
          <h1 className="text-[#FF541F] text-xl">Help</h1>
          <p>customer Support</p>
          <p>Terms and Conditions</p>
          <p>Privacy Policiy</p>
          <p>Contact Us</p>
        </div>
        <div className="text-[#BCBCBC] space-y-3">
          <h1 className="text-[#FF541F] text-xl">Connect With Us</h1>

          <p>@7 Duscasdkl, st New York Ny 1002, USA</p>
          <p>+093402349203</p>
          <p>Team</p>
          <p>username@gmail.com</p>
        </div>
      </div>
      <div className="flex items-center justify-center">
        <Image
          className=""
          src="/footer.png"
          alt=""
          width={1400}
          height={0}
        ></Image>
      </div>
      <div className="flex justify-between items-center py-5 mx-18">
        <div className="text-white">
          {" "}
          <h5>© 2024 All Right Reserved</h5>
        </div>
        <div>

            <Image src="/framfooter.png" alt="" width={150} height={20}></Image>
        </div>
      </div>
    </div>
  );
};

export default Footer;
