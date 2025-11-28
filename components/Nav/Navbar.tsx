"use client";
import { Menu } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const pathname = usePathname();

  const NavDetails = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Contact us", path: "/contact" },
    { name: "About us", path: "/about" },
  ];

  return (
    <nav className=" w-full bg-transparent ">
      <div className="container mx-auto flex justify-between items-center md:py-4  md:px-30 sm:mx-20 ">
        <Link href="/" className="flex items-center mx-3 my-3">
          <Image src="/Logo.png" alt="logo" width={50} height={50} />
        </Link>

        <div className=" gap-11 text-white font-medium  hidden md:flex">
          {NavDetails.map((item, index) => (
            <Link
              key={index}
              href={item.path}
              className={`pb-1 transition-all ${
                pathname === item.path
                  ? "border-b-2 border-[#FF541F]"
                  : "border-b-2 border-transparent"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Button */}
        <button className="hidden md:block   bg-[#FF541F] px-6 py-2 rounded font-semibold text-white hover:opacity-90 transition">
          Login
        </button>

        <button className="md:hidden  mx-4 ">
          <Menu />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
