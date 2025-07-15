"use client";
import Link from "next/link";
import { Logo } from "../global/logo";
import { useState, useEffect } from "react";
import Image from "next/image";

const navItems = [
  { name: "Home", id: "home" },
  { name: "The Founder", id: "founder" },
  { name: "About Tech", id: "about-tech" },
  { name: "Services", id: "services" },
];

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      <div
        className={`fixed w-[90%] md:container right-4 left-4 mx-auto px-8 top-5 flex justify-between items-center z-50 transition-all duration-500 ease-in-out border border-gray-200 rounded-full md:border-none px-4 ${
          isScrolled
            ? "bg-black/20 backdrop-blur-xl py-2 shadow-2xl border-b border-white/10"
            : "bg-transparent py-2"
        }`}
      >
        <div className="transform transition-transform duration-300 hover:scale-105">
          <Image
            src="/Img/Logo_L.svg"
            alt="Orbytx - Digital Solutions Company Logo"
            width={120}
            height={50}
            className="w-[120px]"
            priority
            loading="eager"
          />
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:block px-8 py-4 ">
          <nav className="flex space-x-8">
            {navItems.map((item, index) => (
              <Link
                key={index}
                href={`#${item.id}`}
                className="relative font-medium text-white text-base tracking-wide transition-all duration-300 hover:text-blue-300 group"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-500 transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
          </nav>
        </div>

        {/* Desktop CTA Button */}
        <div className="hidden 2xl:block">
          <Link href="https://t.me/andresogs" target="_blank">
            <Image
              src="/Img/telegram.svg"
              alt="Contact Orbytx on Telegram"
              width={50}
              height={50}
              loading="lazy"
            />
          </Link>
        </div>

        {/* Mobile Hamburger Menu */}
        <button onClick={toggleMobileMenu} className="2xl:hidden">
          <Image
            src="/Img/Menu_.svg"
            alt="Open Mobile Navigation Menu"
            width={120}
            height={120}
            className="w-full h-full"
            loading="lazy"
          />
        </button>
      </div>

      {/* Mobile Sidebar Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/90 backdrop-blur-sm z-40 2xl:hidden transition-all duration-300"
          onClick={toggleMobileMenu}
        />
      )}

      {/* Mobile Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-full bg-[#0B001B9C]/60 backdrop-blur-xl border-l border-white/20 shadow-2xl transform transition-all duration-500 ease-out z-50 2xl:hidden ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full p-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div onClick={toggleMobileMenu}>
              <Logo />
            </div>
            {/* Close Button */}
            <button onClick={toggleMobileMenu} className="text-white">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Mobile Navigation */}
          <nav className="flex flex-col space-y-8 mt-12">
            {navItems.map((item, index) => (
              <Link
                key={index}
                href={`#${item.id}`}
                className="relative text-white text-2xl tracking-wide transition-all duration-300 hover:text-blue-300 hover:translate-x-2 group"
                onClick={toggleMobileMenu}
              >
                <span className="relative z-10 uppercase">{item.name}</span>
                <div className="absolute -left-4 top-1/2 w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 transform -translate-y-1/2"></div>
              </Link>
            ))}
          </nav>
          <div className="md:flex justify-center mt-24">
            <Link href="https://t.me/andresogs" target="_blank">
              <Image
                src="/Img/telegram.svg"
                alt="Contact Orbytx on Telegram"
                width={50}
                height={50}
                loading="lazy"
              />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
