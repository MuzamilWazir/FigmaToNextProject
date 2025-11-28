"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FAQItemProps {
  question: string;
  answer: string;
}

export default function FAQItem({ question, answer }: FAQItemProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-gray-300 py-4">
      {/* Question Row */}
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between items-center text-left"
      >
        <span className="text-lg font-medium">{question}</span>
        <ChevronDown
          className={`h-5 w-5 transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Answer Dropdown */}
      <div
        className={`mt-2 text-gray-600 transition-all duration-300 overflow-hidden ${
          open ? "max-h-40" : "max-h-0"
        }`}
      >
        <p className="py-2">{answer}</p>
      </div>
    </div>
  );
}
