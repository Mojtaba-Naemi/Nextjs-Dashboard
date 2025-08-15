import { BellRing, Mail, SearchIcon, UserX } from "lucide-react";
import React from "react";
import { Input } from "./ui/input";

export const Header = () => {
  return (
    <div>
      <div className="flex justify-between p-3 bg-[#F7F7F7] h-[60px] rounded-[10px]">
        <div>
          <div className="flex items-center rounded-[99px] border-0 bg-white">
            <SearchIcon className="pl-2" />
            <Input className="border-0 outline-0 focus-visible:ring-0" />
          </div>
        </div>
        <div className="flex items-center gap-4 mr-20">
          <div className="p-2 bg-white rounded-full">
            <Mail />
          </div>
          <div className="p-2 bg-white rounded-full">
            <BellRing />
          </div>
          <div className="flex">
            <UserX />
            <div className="flex flex-col pl-2">
              <span className="text-xs ">Totok Michael</span>
              <span className="text-xs">tmechael@gmail.com</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
