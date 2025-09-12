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

  const pathname = usePathname();
  const isHome = pathname === "/";
  const iconColor = menuOpen
    ? isHome
      ? "text-white"  
      : "text-black" 
    : isHome
    ? "text-white"  
    : "text-black";  

  const toggleMenu = () => setMenuOpen(!menuOpen);

  const toggleDropdown = (key) => {
    setOpenDropdown(openDropdown === key ? null : key);
  };

  const getLinkClass = (href, pathname, isMobile = false) => {
    const isActive = pathname === href;
    const base =
      "block px-4 py-3 duration-200 whitespace-nowrap hover:text-[#fcb200]";

    if (isActive) return `${base} text-[#fcb200]`;
    if (isMobile) return `${base} text-black`;
    return `${base} ${pathname === "/" ? "text-white" : "text-black"}`;
  };

  const navItems = [
    {
      label: "Services",
      href: "#",
      key: "services",
      submenu: [
        { label: "Custom Embroidery", href: "/services/embroidery" },
        { label: "Custom Woven", href: "/services/woven" },
        { label: "Printing", href: "/services/printing" },
      ],
    },
    {
      label: "Patch Style",
      href: "/patch-style",
      key: "patch-style",
      submenu: [
        { label: "Chenille", href: "/patch-style/chenille" },
        { label: "PVC", href: "/patch-style/pvc" },
      ],
    },
    {
      label: "Portfolio",
      href: "/portfolio",
      key: "portfolio",
      submenu: [
        { label: "Military", href: "/portfolio/military" },
        { label: "Corporate", href: "/portfolio/corporate" },
      ],
    },
  ];

  return (
    <header className={`${isHome ? "bg-transparent" : "bg-white"}`}>
      <section className="bg-[#1f4f97] text-white py-2 hidden lg:block">
        <div className="container flex justify-between gap-1.5">
          <a
            href="tel:(888) 710-7455" target="_blank"
            className="flex justify-center items-center gap-2 hover:text-[#fcb200]"
          >
            <FaPhone />
            (888) 710-7455
          </a>
          <a
            href="mailto:info@patchmakersusa.com" target="_blank"
            className="flex justify-center items-center gap-2 hover:text-[#fcb200]"
          >
            <IoMail />
            info@patchmakersusa.com
          </a>
          <p>100% Quality Guarantee | Free Shipping and Design Service</p>
        </div>
      </section>
      <section className={`container flex items-center justify-between py-4 relative z-40`}>
        {/* Logo */}
        <Link href="/">
          <Image
            src="/assets/images/logo.webp"
            alt="Patch Makers USA Logo"
            width={128}
            height={64}
            className="w-[128px]"
          />
        </Link>

        {/* Hamburger Icon (Mobile Only) */}
        <button
          className="xl:hidden cursor-pointer text-3xl"
          onClick={toggleMenu}
          aria-label="Toggle navigation"
        >
          {menuOpen ? (
            <HiOutlineX className={iconColor} />
          ) : (
            <HiOutlineMenu className={iconColor} />
          )}
        </button>

        {/* Navigation */}
        <nav
          className={`${
            menuOpen
              ? "block absolute bg-white text-black top-full left-0 "
              : "hidden"
          } w-full border-t xl:border-0 xl:static xl:w-auto xl:flex xl:items-center xl:gap-3 
           xl:bg-transparent xl:${isHome ? "text-white" : "text-black"} z-40`}
        >
          {/* Static Links */}
          <Link
            href="/"
            className={getLinkClass("/", pathname, menuOpen)}
            onClick={() => setMenuOpen(false)}
          >
            Home
          </Link>

          {/* Dropdowns */}
          {navItems.map((item) => (
            <div
              key={item.key}
              className="group relative w-full xl:w-auto px-4 py-3 cursor-pointer"
            >
              {/* Dropdown Trigger */}
              <div
                className="flex justify-between items-center xl:gap-2"
                onClick={() => toggleDropdown(item.key)}
              >
                <Link
                  href={item.href}
                  className={getLinkClass(item.href, pathname, menuOpen)}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
                <IoMdArrowDropdown className={`text-lg ${iconColor}`} />
              </div>

              {/* Mobile Dropdown */}
              <div
                className={`xl:hidden ${
                  openDropdown === item.key ? "block" : "hidden"
                } pl-4 pt-2`}
              >
                {item.submenu.map((subItem, i) => (
                  <Link
                    key={i}
                    href={subItem.href}
                    className={`block px-4 py-2 text-sm hover:bg-gray-100 duration-200 ${
                      pathname === subItem.href
                        ? "text-[#fcb200]"
                        : "text-black hover:text-[#fcb200]"
                    }`}
                    onClick={() => setMenuOpen(false)}
                  >
                    {subItem.label}
                  </Link>
                ))}
              </div>

              {/* Desktop Dropdown */}
              <div className="hidden xl:group-hover:block absolute left-0 top-full duration-200 bg-white text-black shadow-md border rounded-md min-w-[180px] z-30">
                {item.submenu.map((subItem, i) => (
                  <Link
                    key={i}
                    href={subItem.href}
                    className={`block px-4 py-2 text-sm rounded-md duration-200 hover:bg-gray-100 ${
                      pathname === subItem.href
                        ? "text-[#fcb200]"
                        : "text-black hover:text-[#fcb200]"
                    }`}
                  >
                    {subItem.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}

          {/* Remaining Static Links */}
          <Link
            href="/about-us"
            className={getLinkClass("/about-us", pathname, menuOpen)}
            onClick={() => setMenuOpen(false)}
          >
            About Us
          </Link>
          <Link
            href="/pricing"
            className={getLinkClass("/pricing", pathname, menuOpen)}
            onClick={() => setMenuOpen(false)}
          >
            Pricing
          </Link>
          <Link
            href="/blog"
            className={getLinkClass("/blog", pathname, menuOpen)}
            onClick={() => setMenuOpen(false)}
          >
            Blog
          </Link>
          <Link
            href="/contact-us"
            className={getLinkClass("/contact-us", pathname, menuOpen)}
            onClick={() => setMenuOpen(false)}
          >
            Contact Us
          </Link>
        </nav>
      </section>
    </header>
  );
}
