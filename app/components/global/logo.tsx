import Link from "next/link";
import Image from "next/image";

interface LogoProps {
  className?: string;
}

export const Logo = ({ className }: LogoProps) => {
  return (
    <Link href="/">
      <Image
        className={className}
        width={120}
        height={200}
        src="/Images/Logo.svg"
        alt="Orbytx - Digital Solutions Company Logo"
        priority
        loading="eager"
      />
    </Link>
  );
};
