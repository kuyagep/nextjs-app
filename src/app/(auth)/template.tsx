"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";
import "./styles.css";
import { useState } from "react";

const navLinks = [
  { href: '/register', label: 'Register' },
  { href: '/login', label: 'Login' },
  { href: '/forgot-password', label: 'Forgot Password' },
];

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {

  const [input, setInput] = useState("");
  const pathname = usePathname();

  return (
    <html lang="en">
      <body>
        <div>
          <input type="text" value={input} onChange={(e)=> setInput(e.target.value)} />
        </div>
        {navLinks.map((link) => {
          const isActive = pathname === link.href || (pathname.startsWith(link.href) && link.href !== "/");
          return(
            <Link className={isActive? "font-bold mr-4": "text-blue-500 mr 4"} href={link.href} key={link.href}>{link.label}</Link>
          );
        })}
        
        {children}

 
      </body>
    </html>
  )
}
