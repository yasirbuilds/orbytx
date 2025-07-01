import Link from "next/link";
import { Logo } from "../global/logo";

const navItems = [
  { name: "Home", id: "home" },
  { name: "The Founder", id: "founder" },
  { name: "About Tech", id: "about-tech" },
  { name: "Services", id: "services" },
];

const Header = () => {
  return (
    <div className="absolute w-full px-10 top-[30px] flex justify-between items-center z-10 roboto">
      <Logo />

      <div className="bg-[#484ca41a] rounded-full border border-solid border-white px-12 py-3.5">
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

      <button className="bg-[#484ca41a] rounded-full border border-solid border-white text-white text-lg font-normal px-12 py-3">
        Let&apos;s Build
      </button>
    </div>
  );
};

export default Header;
