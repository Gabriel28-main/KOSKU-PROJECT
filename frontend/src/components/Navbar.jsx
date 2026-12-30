"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="p-5 w-full rounded-b-xl bg-[#F8F9FA] flex font-fredoka">
      <Image src={"/image/Logo.svg"} alt="logo" width={120} height={0} />

      <div>
        <Link href="#home">Home</Link>
        <Link href="#about">About</Link>
        <Link href="#rooms">Rooms</Link>
        <Link href="#contact">Contact</Link>
        
      </div>
    </nav>
  );
}
