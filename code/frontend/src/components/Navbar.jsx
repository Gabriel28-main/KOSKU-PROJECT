"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
      <nav className=" w-full rounded-b-xl bg-[#F8F9FA] font-fredoka justify-between p-5 md:block lg:flex">
      <Image src={"/image/Logo.svg"} alt="logo" width={120} height={0} />

      <div className="gap-15 flex text-xl">
        <Link href="#home">Home</Link>
        <Link href="#about">About</Link>
        <Link href="#rooms">Rooms</Link>
        <Link href="#contact">Contact</Link>
      </div>
    </nav>
  );
}
