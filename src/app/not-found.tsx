import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-center px-6">
      <p className="text-sm font-semibold tracking-[0.16em] text-green uppercase">404</p>
      <h1 className="mt-3 font-display text-5xl text-navy">Page not found</h1>
      <p className="mt-4 text-lg text-navy-soft">
        That address is not on this website. পাতাটি এই সাইটে নেই।
      </p>
      <div className="mt-6 flex gap-3">
        <Link href="/en/" className="rounded-full bg-green px-5 py-3 font-semibold text-white">
          English home
        </Link>
        <Link
          href="/bn/"
          className="rounded-full border border-line bg-white px-5 py-3 font-semibold"
        >
          বাংলা হোম
        </Link>
      </div>
    </main>
  );
}
