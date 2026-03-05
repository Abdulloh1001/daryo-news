import React from "react";
import { ChevronDown, ChevronUp, Search } from "lucide-react";

export default function Navbar() {
  return (
    <div className="shadow-lg">
      <div className="flex items-center justify-between py-4 w-[1300px] mx-auto font-serif font-semibold text-[15px]">
        <div className="w-48 justify-center items-center flex">
          <img src="/logo_uz.svg" alt="logo" />
        </div>
        <ul className="flex  items-center gap-10  uppercase">
          <li className="flex">
            <a href="">Amir temur tavalludining 690 yilligi</a>
            <div className="ml-2">
              <ChevronDown />
            </div>
          </li>
          <li className="flex">
            <a href="">O'zbekiston</a>
            <div className="ml-2">
              <ChevronDown />
            </div>
          </li>
          <li className="flex">
            <a href="">Siyosat</a>
            <div className="ml-2">
              <ChevronDown />
            </div>
          </li>
          <li className="flex">
            <a href="">Jamiyat</a>
            <div className="ml-2">
              <ChevronDown />
            </div>
          </li>
          <li className="flex">
            <a href="">Tahlil</a>
            <div className="ml-2">
              <ChevronDown />
            </div>
          </li>
          <li className="flex">
            <a href="">Tadbirlar</a>
            <div className="ml-2">
              <ChevronDown />
            </div>
          </li>
        </ul>
        <div className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-sm cursor-pointer">
          <Search className="w-5 h-5 text-gray-500" />
        </div>
      </div>
    </div>
  );
}
