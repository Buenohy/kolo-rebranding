import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-muted flex items-center justify-between px-14 py-12">
      <div className="flex items-center justify-center gap-2.5">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        <span>Kolo</span>
      </div>
      <div className="flex gap-6">
        <span>
          <Link href="/" className="hover:text-destructive">
            Pricing
          </Link>
        </span>
        <span>
          <Link href="/" className="hover:text-destructive">
            Careers
          </Link>
        </span>
      </div>
    </footer>
  );
}
