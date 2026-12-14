'use client'

import Link from "next/link";
import { usePathname } from "next/navigation";
import RegistrationForm from "../RegistrationForm/RegistrationForm";
import LoginForm from "../LoginForm/LoginForm";
import { useAuth } from "../AuthProvider/AuthProvider";
import { FaUserLarge } from "react-icons/fa6";
import { Button } from "@/components/ui/button"
import { logoutUser } from "@/lib/api/api";

export default function Header() {
  const { user, loading } = useAuth();

  const handleLogout = async () => {
    await logoutUser();
  };

  const pathname = usePathname();
  return (
    <>
      <header className={`border-b border-border ${pathname === "/" ? "bg-bg-primary" : "bg-bg-secondary"} `}>
        <div className="flex items-center mx-auto h-24 max-w-[1184px]">
          <Link href="/" className="group font-bold text-xl/[1.2] tracking-tight focus:outline-none hover:text-button focus:text-button transition-color duration-250 ease-in-out"><span className="text-button group-hover:text-main group-focus:text-main transition-color duration-250 ease-in-out">psychologists.</span>services</Link>

          <nav className="flex items-center gap-10 ml-[130px]">
            <Link href="/" className="leading-[1.25] tracking-tight focus:outline-none hover:text-button focus:text-button transition-color duration-250 ease-in-out">Home</Link>
            <Link href="/psychologists" className="relative leading-[1.25] tracking-tight focus:outline-none hover:text-button focus:text-button transition-color duration-250 ease-in-out">Psychologists{pathname === '/psychologists' && <span className="absolute w-2 h-2 -bottom-[10px] right-[calc(50%-4px)] bg-button rounded-full"></span>}</Link>
            {user && (
              <Link href="/favorites" className="relative leading-[1.25] tracking-tight focus:outline-none hover:text-button focus:text-button transition-colors duration-250 ease-in-out">Favorites{pathname === '/favorites' && (<span className="absolute w-2 h-2 -bottom-[10px] right-[calc(50%-4px)] bg-button rounded-full" />)}</Link>
            )}
          </nav>
        
          {loading ? <p className="ml-auto mr-23 leading-[1.25] tracking-tight">Loading...</p> : user ?
            <div className="flex gap-7 ml-auto">
              <div className="flex gap-[14px] items-center">
                <div className="flex justify-center items-center w-10 h-10 text-bg-primary bg-button rounded-[10px]"><FaUserLarge size={20} /></div>

                <p className="font-medium leading-[1.25] tracking-tight">{user.displayName || "User"}</p>
              </div>
              <Button variant="default" onClick={handleLogout} className="py-[14px] px-8 w-full max-w-[135px] h-12 leading-[1.25] tracking-tight text-main bg-transparent border border-border hover:border-button hover:bg-transparent focus:border-button focus:bg-transparent focus:outline-none active:border-button active:bg-button active:text-bg-primary transmition-colors duration-250 ease-in-out rounded-[30px]">Log out</Button>
            </div> :
            <div className="flex gap-2 ml-auto">
              <LoginForm />
              <RegistrationForm />
            </div>
          }
        </div>
      </header>
    </>
  );
}