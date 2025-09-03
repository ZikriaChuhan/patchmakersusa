"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { IoMail } from "react-icons/io5";
import { FaPhone } from "react-icons/fa6";
import { usePathname } from "next/navigation";
import { IoMdArrowDropdown } from "react-icons/io";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const toggleDropdown = (key) =>
    setOpenDropdown(openDropdown === key ? null : key);


  const getLinkClass = (href, pathname) => {
  const isActive = pathname === href;
  const isHome = pathname === "/";

  const base = "block px-4 py-3 duration-200 whitespace-nowrap hover:text-[#fcb200]";

  if (isActive) {
    return `${base} text-[#fcb200]`;
  } else {
    return `${base} ${isHome ? 'text-white' : 'text-black'}`;
  }
};

 const pathname = usePathname();

  return (
    <header>
    <section className="bg-[#1f4f97] text-white py-2 hidden lg:block">
        <div className="container flex justify-between gap-1.5">
          <a
            href="tel:(888) 710-7455"
            className="flex justify-center items-center gap-2 hover:text-[#fcb200]"
          >
            <FaPhone />
            (888) 710-7455
          </a>
          <a
            href="mailto:info@patchmakersusa.com"
            className="flex justify-center items-center gap-2 hover:text-[#fcb200]"
          >
            <IoMail />
            info@patchmakersusa.com
          </a>
          <p>100% Quality Guarantee | Free Shipping and Design Service</p>
        </div>
      </section>
      <section className="container flex items-center justify-between py-4 relative z-40">
        <Link href="/">
          <Image
            src="/assets/images/logo.webp"
            alt="Patch Makers USA Logo"
            width={128}
            height={64}
          />
        </Link>
      {/* Hamburger Button (Mobile Only) */}
      <button
        className="xl:hidden text-3xl text-white"
        onClick={toggleMenu}
        aria-label="Toggle navigation"
      >
        {menuOpen ? <HiOutlineX /> : <HiOutlineMenu />}
      </button>

      {/* Navigation Links */}
      <nav
        className={`${
          menuOpen ? 'block' : 'hidden'
        } absolute top-full left-0 w-full border-t xl:border-0 xl:static xl:w-auto xl:flex xl:items-center xl:gap-6 bg-white xl:bg-transparent xl:text-white z-40`}
      >
        <Link href="/" className={getLinkClass("/", pathname)}>
          Home
        </Link>

        {/* Reusable Dropdown */}
        {[
          {
            label: 'Services',
            href: '/services',
            key: 'services',
            submenu: [
              { label: 'Custom Embroidery', href: '/services/embroidery' },
              { label: 'Custom Woven', href: '/services/woven' },
              { label: 'Printing', href: '/services/printing' },
            ],
          },
          {
            label: 'Patch Style',
            href: '/patch-style',
            key: 'patch-style',
            submenu: [
              { label: 'Chenille', href: '/patch-style/chenille' },
              { label: 'PVC', href: '/patch-style/pvc' },
            ],
          },
          {
            label: 'Portfolio',
            href: '/portfolio',
            key: 'portfolio',
            submenu: [
              { label: 'Military', href: '/portfolio/military' },
              { label: 'Corporate', href: '/portfolio/corporate' },
            ],
          },
        ].map((item) => (
          <div
            key={item.key}
            className="group relative w-full md:w-auto px-4 py-3 cursor-pointer"
          >
            {/* Mobile & Desktop Label + Icon */}
            <div
              className="flex justify-between items-center md:gap-2"
              onClick={() => toggleDropdown(item.key)}
            >
              <Link href={item.href} className={getLinkClass(item.href, pathname)}>
                {item.label}
              </Link>
              <IoMdArrowDropdown className="text-lg " />
            </div>

            {/* Mobile Dropdown (click) */}
            <div
              className={`xl:hidden ${
                openDropdown === item.key ? 'block' : 'hidden'
              } pl-4 pt-2`}
            >
              {item.submenu.map((subItem, i) => (
                <Link
                  key={i}
                  href={subItem.href}
                   className={`block px-4 py-2 text-sm hover:bg-gray-100 duration-200 ${
                  pathname === subItem.href ? "text-[#fcb200]" : "text-black hover:text-[#fcb200]"
                }`}
                >
                  {subItem.label}
                </Link>
              ))}
            </div>

            {/* Desktop Dropdown (hover) */}
            <div className="hidden md:group-hover:block absolute left-0 top-full duration-200 bg-white text-black shadow-md border rounded-md min-w-[180px] z-30">
              {item.submenu.map((subItem, i) => (
                <Link
                  key={i}
                  href={subItem.href}
                  className={`block px-4 py-2 text-sm rounded-md duration-200 hover:bg-gray-100 ${
                  pathname === subItem.href ? "text-[#fcb200]" : "text-black hover:text-[#fcb200]"
                }`}
                >
                  {subItem.label}
                </Link>
              ))}
            </div>
          </div>
        ))}

        {/* Remaining static links */}
        <Link href="/about-us" className={getLinkClass("/about-us", pathname)}>
          About Us
        </Link>
        <Link href="/pricing" className={getLinkClass("/pricing", pathname)}>
          Pricing
        </Link>
        <Link href="/blog" className={getLinkClass("/blog", pathname)}>
          Blog
        </Link>
        <Link href="/contact-us" className={getLinkClass("/contact-us", pathname)}>
          Contact Us
        </Link>
      </nav>
      </section>
    </header>
  );
}
