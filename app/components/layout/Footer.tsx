"use client";

import Image from "next/image";
import Link from "next/link";
import Marquee from "react-fast-marquee";

const Footer = () => {
  return (
    <footer className="flex flex-col items-center justify-center pt-12 overflow-hidden">
      <h2 className="uppercase md:text-8xl text-4xl leading-[1.3] mb-6 px-4 text-center">
        <span className="mont-reg md:mr-4 mr-2">Built to</span>
     
        <span className="bg-gradient-to-r from-[#00F6FF] to-[#7A00FF] bg-clip-text text-transparent">
          EXECUTE.
        </span>
        <br />
        <span className="mont-reg md:mr-4 mr-2">Ready to</span>

        <span className="bg-gradient-to-r from-[#00F6FF] to-[#7A00FF] bg-clip-text text-transparent">
          Scale.
        </span>
      </h2>
      <div className="my-8 px-4 text-sm md:text-2xl md:w-1/2 mx-auto text-center">
        <p>
          If your team is building with urgency, structure and long-term vision,
          Orbytx is ready to power your execution layer.
        </p>
      </div>
      <div className="pl-4 flex justify-center gap-5">
        <Link href="https://t.me/andresogs" className="hover:scale-110 transition-transform duration-300">
          <Image
            src="/Social/tg.png"
            alt="Contact Orbytx on Telegram"
            width={40}
            height={40}
            loading="lazy"
          />
        </Link>
        <Link href="https://x.com/orbytx?s=21" className="hover:scale-110 transition-transform duration-300">
          <Image
            src="/Social/x.png"
            alt="Contact Orbytx on X"
            width={40}
            height={40}
            loading="lazy"
          />
        </Link>
        <Link href="https://vt.tiktok.com/ZSBbuagd5/" className="hover:scale-110 transition-transform duration-300">
          <Image
            src="/Social/tt.png"
            alt="Contact Orbytx on TikTok"
            width={40}
            height={40}
            loading="lazy"
          />
        </Link>
        <Link href="https://www.instagram.com/orbytx?igsh=eGJnbHhocW9mMXhx" className="hover:scale-110 transition-transform duration-300">
          <Image
            src="/Social/ig.png"
            alt="Contact Orbytx on Instagram"
            width={40}
            height={40}
            loading="lazy"
          />
        </Link>
      </div>
      <div className="mt-5">
        <Marquee speed={50} className="md:text-9xl text-6xl uppercase font-extrabold overflow-hidden" gradient={false} pauseOnHover={false}>
          Orbytx . Execution . Across . Web2 . Web3 . AI
        </Marquee>
      </div>
      <div className="flex flex-row justify-between w-full items-center mt-10 px-4">
     
          <p className="text-sm md:text-base text-[#AAAAAA]">
            © 2025 Orbytx.
       
            Terms and Conditions
       
            All Rights Reserved
          </p>
        
        <div
          className="bg-[#AAAAAA] py-6 px-10 cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <Image
            src="/Img/Top_Icon.svg"
            alt="Top_Icon"
            width={22}
            height={22}
            loading="lazy"
          />
   
      </div>
      </div>
    </footer>
  );
};

export default Footer;
