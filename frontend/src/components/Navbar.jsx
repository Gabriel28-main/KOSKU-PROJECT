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
        <Link href="#about">Home</Link>
        <Link href="#rooms">Home</Link>
        <Link href="#contact">Home</Link>
        
      </div>
    </nav>
  );
}
