import Image from "next/image";
import Link from "next/link";

export default function Logo({ className = "h-10" }: { className?: string }) {
  return (
    <Link href="/" className="flex items-center" aria-label="Wasilo Digital home">
      <Image
        src="/logo.png"
        alt="Wasilo Digital"
        width={160}
        height={50}
        className={`${className} w-auto dark:hidden`}
        priority
      />
      <Image
        src="/logo-dark.png"
        alt="Wasilo Digital"
        width={160}
        height={50}
        className={`${className} hidden w-auto dark:block`}
        priority
      />
    </Link>
  );
}