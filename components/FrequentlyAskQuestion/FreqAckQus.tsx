import React from "react";
import FAQItem from "./FQS";
import Image from "next/image";
const FreqAckQus = () => {
  return (
    <div className="bg-black text-white relative    ">
      <div className="relative md:block hidden ">
        <Image src="/rect01.png" alt="" width={90} height={90}></Image>
      </div>
      <div className=" absolute bottom-0  md:block hidden">
        <Image src="/roundCircle.png" alt="" width={90} height={90}></Image>
      </div>

      <div className=" absolute right-0  md:block hidden ">
        <Image src="/Circle.png" alt="" width={90} height={90}></Image>
      </div>
      <div className="md:mx-50  mx-8 ">
        <h1 className="text-6xl flex items-center justify-center  text-center font-semibold my-2 mx-50  ">
          Frequently Asked Questions
        </h1>
        <p className="md:mx-50  my-4 text-center ">
          Got questions? We've got answers. Find everything you need to know
          about using our platform, plans, and features.
        </p>

        <div className="my-8 mx-8 md:mx-50  space-y-6">
          <FAQItem
            question="What is your refund policy?"
            answer="We offer a full refund within 30 days if you're not satisfied."
          />

          <FAQItem
            question="What is your refund policy?"
            answer="We offer a full refund within 30 days if you're not satisfied."
          />

          <FAQItem
            question="Do you offer customer support?"
            answer="Yes! Our team is available 24/7 to help you with any issue."
          />

          <FAQItem
            question="Can I switch my plan later?"
            answer="Absolutely! You can upgrade or downgrade anytime."
          />
        </div>
      </div>
    </div>
  );
};

export default FreqAckQus;
