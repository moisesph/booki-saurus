import Link from "next/link";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`font-serif text-white ${className}`}>
      Connecto<span className="italic">saurus</span>
    </Link>
  );
}
