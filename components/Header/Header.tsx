'use client'

import Link from "next/link";
import { usePathname } from "next/navigation";
import RegistrationForm from "../RegistrationForm/RegistrationForm";
import LoginForm from "../LoginForm/LoginForm";

export default function Header() {
  const pathname = usePathname();
  return (
    <>
      <header className={`border-b border-border ${pathname === "/" ? "bg-bg-primary" : "bg-bg-secondary"} `}>
        <div className="flex items-center mx-auto h-24 max-w-[1184px]">
          <Link href="/" className="group font-bold text-xl/[1.2] tracking-tight focus:outline-none hover:text-button focus:text-button transition-color duration-250 ease-in-out"><span className="text-button group-hover:text-main group-focus:text-main transition-color duration-250 ease-in-out">psychologists.</span>services</Link>

          <nav className="flex items-center gap-10 ml-[130px]">
            <Link href="/" className="leading-[1.25] tracking-tight focus:outline-none hover:text-button focus:text-button transition-color duration-250 ease-in-out">Home</Link>
            <Link href="/psychologists" className="relative leading-[1.25] tracking-tight focus:outline-none hover:text-button focus:text-button transition-color duration-250 ease-in-out">Psychologists{pathname === '/psychologists' && <span className="absolute w-2 h-2 -bottom-[calc(6px+4px)] right-[calc(50%-4px)] bg-button rounded-full"></span>}</Link>
          </nav>
        
          <div className="flex gap-2 ml-auto">
            <LoginForm />
            <RegistrationForm />
          </div>
        </div>
      </header>
    </>
  );
}