"use client";
import Link from "next/link";
import { Logo } from "../global/logo";
import { useState } from "react";

const navItems = [
  { name: "Home", id: "home" },
  { name: "The Founder", id: "founder" },
  { name: "About Tech", id: "about-tech" },
  { name: "Services", id: "services" },
];

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      <div className="absolute w-full md:px-10 px-4 top-[30px] flex justify-between items-center z-10 roboto">
        <Logo />

        {/* Desktop Navigation */}
        <div className="hidden 2xl:block bg-[#484ca41a] rounded-full border border-solid border-white px-12 py-3.5">
          <nav className="flex space-x-10">
            {navItems.map((item, index) => (
              <Link
                key={index}
                href={`#${item.id}`}
                className="font-normal text-white text-lg"
              >
                {item.name}
              </Link>
            ))}
          </nav>
        </div>

        {/* Desktop Button */}
        <button className="hidden 2xl:block bg-[#484ca41a] rounded-full border border-solid border-white text-white text-lg font-normal px-12 py-3">
          Let&apos;s Build
        </button>

        {/* Mobile Hamburger Menu */}
        <button
          onClick={toggleMobileMenu}
          className="2xl:hidden bg-[#484ca41a] rounded-full border border-solid border-white p-3 text-white"
        >
          <svg
            className="w-6 h-6"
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
          className="fixed inset-0 bg-black/80 z-40 2xl:hidden"
          onClick={toggleMobileMenu}
        />
      )}

      {/* Mobile Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-80 bg-[linear-gradient(135deg,rgba(122,0,255,1)_0%,rgba(0,246,255,1)_100%)] border-l border-white transform transition-transform duration-300 ease-in-out z-50 2xl:hidden ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full p-6">
          {/* Close Button */}
          <button
            onClick={toggleMobileMenu}
            className="self-end mb-8 text-white p-2"
          >
            <svg
              className="w-10 h-10"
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
          <nav className="flex flex-col space-y-12 mt-6">
            {navItems.map((item, index) => (
              <Link
                key={index}
                href={`#${item.id}`}
                className="font-normal text-white text-3xl hover:text-gray-300 transition-colors"
                onClick={toggleMobileMenu}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Mobile Button */}
          <button
            onClick={toggleMobileMenu}
            className="bg-[#484ca41a] rounded-full border border-solid border-white text-white text-lg font-normal px-8 py-3 mt-auto mb-6"
          >
            Let&apos;s Build
          </button>
        </div>
      </div>
    </>
  );
};

export default Header;
