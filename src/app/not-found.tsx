import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center bg-[#070B12] text-[#F7F5EF] px-6 text-center">
      <div className="flex items-center justify-center gap-6">
        <h1 className="text-2xl font-medium pr-6 border-r border-white/30 leading-[49px]">
          404
        </h1>
        <h2 className="text-sm font-normal text-white/85">
          This page could not be found.
        </h2>
      </div>
      <Link href="/" className="uniway-btn mt-8">
        <span>Return Home</span>
        <span className="uniway-btn-orb">
          <ArrowRight size={15} />
        </span>
      </Link>
    </div>
  );
}
