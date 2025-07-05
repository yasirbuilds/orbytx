"use client";
import Link from "next/link";
import { Logo } from "../global/logo";
import { Button } from "../global/Button";
import { useState, useEffect } from "react";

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
      <div className={`fixed w-full md:px-10 px-4 top-0 flex justify-between items-center z-50 roboto transition-all duration-500 ease-in-out ${
        isScrolled 
          ? "bg-black/20 backdrop-blur-xl py-4 shadow-2xl border-b border-white/10" 
          : "bg-transparent py-8"
      }`}>
        <div className="transform transition-transform duration-300 hover:scale-105">
          <Logo />
        </div>

        {/* Desktop Navigation */}
        <div className="hidden 2xl:block bg-gradient-to-r from-white/10 to-white/5 rounded-full border border-white/20 backdrop-blur-md px-8 py-4 shadow-2xl">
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
          <Button variant="primary" size="md">
            Let&apos;s Build
          </Button>
        </div>

        {/* Mobile Hamburger Menu */}
        <button
          onClick={toggleMobileMenu}
          className="2xl:hidden bg-gradient-to-r from-white/10 to-white/5 rounded-full border border-white/20 backdrop-blur-md p-4 text-white shadow-2xl transition-all duration-300 hover:scale-110 hover:bg-white/20"
        >
          <svg
            className={`w-6 h-6 transition-transform duration-300 ${isMobileMenuOpen ? 'rotate-90' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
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
        className={`fixed top-0 right-0 h-full w-full bg-gradient-to-br from-[#7A00FF] via-[#7A00FF] to-[#00F6FF] backdrop-blur-xl border-l border-white/20 shadow-2xl transform transition-all duration-500 ease-out z-50 2xl:hidden ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full p-8">
          {/* Close Button */}
          <button
            onClick={toggleMobileMenu}
            className="self-end mb-8 text-white p-3 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-300 hover:scale-110"
          >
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

          {/* Mobile Navigation */}
          <nav className="flex flex-col space-y-8 mt-6">
            {navItems.map((item, index) => (
              <Link
                key={index}
                href={`#${item.id}`}
                className="relative font-medium text-white text-2xl tracking-wide transition-all duration-300 hover:text-blue-300 hover:translate-x-2 group"
                onClick={toggleMobileMenu}
              >
                <span className="relative z-10 font-extrabold uppercase">{item.name}</span>
                <div className="absolute -left-4 top-1/2 w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 transform -translate-y-1/2"></div>
              </Link>
            ))}
          </nav>

          {/* Mobile CTA Button */}
          <div className="w-full flex justify-center mt-auto">
            <Button variant="primary" className="w-full" size="lg" onClick={toggleMobileMenu}>
              Let&apos;s Build
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
