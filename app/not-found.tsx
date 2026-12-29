import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="ink flex flex-col items-start gap-5 px-[5%] py-24">
      <span aria-hidden="true" lang="ja" className="ink-mark">迷</span>
      <h1 className="ink-brush text-5xl">Page not found</h1>
      <p>There is nothing at this address.</p>
      <Link href="/" className="ink-chip inline-flex items-center">Back to the home page</Link>
    </div>
  );
}
