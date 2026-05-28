import Link from "next/link";

export function Logo() {
  return (
    <Link
      href="/"
      className="font-serif text-2xl font-bold tracking-tight text-brand-brown md:text-[1.75rem]"
    >
      AnaDecor
    </Link>
  );
}
