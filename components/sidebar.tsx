"use client";

import { cn } from "@/lib/utils";
import {
  CalendarSearch,
  ChartNoAxesCombined,
  Drama,
  LayoutDashboard,
  LifeBuoy,
  LogOut,
  Settings,
  Users,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

export const Sidebar = () => {
  const pathname = usePathname();

  return (
    <div className="bg-[#F7F7F7] rounded-[10px] pl-2">
      <div className="flex pt-10 pl-5">
        <img
          src="glogo.png"
          width={35}
          height={20}
          alt="logo"
          className="rounded-[80px]"
        />
        <span className="pt-3 pl-2"> Donezo</span>
      </div>
      <div className="pt-10 pl-5 text-xs text-gray-400">MENU</div>
      <Link href="/projects" className="pt-4 pl-5 flex">
        <LayoutDashboard className="text-green-700 text-xs" />
        <span
          className={cn(
            "pl-2 text-lg text-black",
            pathname === "/projects" ? "text-green-500 font-bold text-2xl" : ""
          )}
        >
          Dashboard
        </span>
      </Link>
      <Link href="/tasks" className="pl-5 pt-5 flex">
        <Drama className="text-xs text-gray-400" />
        <span
          className={cn(
            "pl-2 text-gray-700",
            pathname === "/tasks" ? "text-green-500 font-bold text-2xl" : ""
          )}
        >
          Tasks
        </span>
      </Link>
      <div className="pl-5 pt-5 flex">
        <CalendarSearch className="text-xs text-gray-400" />
        <span className="pl-2 text-gray-700">Calendar</span>
      </div>
      <div className="pl-5 pt-5 flex">
        <ChartNoAxesCombined className="text-xs text-gray-400" />
        <span className="pl-2 text-gray-700">Analytices</span>
      </div>

      <Link href="teams" className="pl-5 pt-5 flex">
        <Users className="text-xs text-gray-400" />
        <span
          className={cn(
            "pl-2 text-gray-700",
            pathname === "/teams"
              ? "text-green-500 font-bold text-2xl"
              : "The URL you entered is wrong!"
          )}
        >
          Team
        </span>
      </Link>

      {/* General */}
      <div className="pt-14 pl-5 text-xs text-gray-400">GENERAL</div>
      <div className="pl-5 pt-5 flex">
        <Settings className="text-xs text-gray-400" />
        <span className="pl-2 text-gray-700">Settings</span>
      </div>
      <div className="pl-5 pt-5 flex">
        <LifeBuoy className="text-xs text-gray-400" />
        <span className="pl-2 text-gray-700">Help</span>
      </div>
      <div className="pl-5 pt-5 flex">
        <LogOut className="text-xs text-gray-400" />
        <span className="pl-2 text-gray-700">Logout</span>
      </div>
    </div>
  );
};
