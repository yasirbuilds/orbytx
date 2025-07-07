"use client";

import Image from "next/image";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="pt-12">
      <h2 className="uppercase md:text-6xl text-4xl leading-[1.3] mb-6 px-4 md:text-center">
        <span className="mont-reg">Built to</span>
        <br />
        <span className="bg-gradient-to-r from-[#00F6FF] to-[#7A00FF] bg-clip-text text-transparent">
          EXECUTE.
        </span>
        <br />
        <span className="mont-reg">Ready to</span>
        <br />
        <span className="bg-gradient-to-r from-[#00F6FF] to-[#7A00FF] bg-clip-text text-transparent">
          Scale.
        </span>
      </h2>
      <div className="my-8 px-4 text-sm md:text-lg md:text-center">
        <p>
          If your team is building with urgency, structure and long-term vision,
          Orbytx is ready to power your execution layer.
        </p>
      </div>
      <div className="pl-4 md:flex justify-center">
        <Link href="">
          <Image
            src="/Img/telegram.svg"
            alt="Telegram_Icon"
            width={50}
            height={50}
          />
        </Link>
      </div>
      <div className="mt-5">
        <Link href="/">
          <Image
            src="/Img/Logo_F.svg"
            alt="Logo"
            width={50}
            height={50}
            className="w-full md:w-6/12 mx-auto"
          />
        </Link>
      </div>
      <div className="flex justify-between md:justify-center md:gap-72 items-center mt-10 px-4">
        <div>
          <p className="text-sm md:text-base text-[#AAAAAA]">
            © 2025 Orbytx.
            <br />
            Terms and Conditions
            <br />
            All Rights Reserved
          </p>
        </div>
        <div
          className="bg-[#AAAAAA] py-6 px-10 cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <Image
            src="/Img/Top_Icon.svg"
            alt="Top_Icon"
            width={22}
            height={22}
          />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
