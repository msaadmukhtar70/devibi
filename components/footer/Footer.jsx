'use client';
import Image from "next/image";
import Link from "next/link";
import { footerNav } from "@/lib/navigation";

const Footer_01 = () => {
  const year = new Date().getFullYear();
  const columns = [
    { title: "Solutions", links: footerNav.solutions },
    { title: "Services", links: footerNav.services },
    { title: "Work", links: footerNav.work },
    { title: "Company", links: footerNav.company },
  ];

  return (
    <footer className="relative z-[1] -mt-[70px] overflow-hidden rounded-tl-[30px] rounded-tr-[30px] bg-colorLinenRuffle lg:rounded-tl-[50px] lg:rounded-tr-[50px]">
      <div className="global-container">
        <div className="h-[1px] w-full bg-black/10" />

        <div className="py-14 xl:py-[90px]">
          <div className="flex flex-col gap-8 border-b border-black/10 pb-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <Link href="/" className="inline-block" aria-label="Go to homepage">
                <Image
                  src="/assets/img_placeholder/devibi-logo.png"
                  alt="Company logo"
                  width={150}
                  height={48}
                  className="h-auto w-[120px]"
                  priority
                />
              </Link>
              <p className="mt-5 font-dmSans text-[16px] leading-[1.7] text-black/75">
                Devibi is a UK-registered software development agency for founders
                and firms that need senior product thinking, faster delivery, and
                clearer momentum.
              </p>
            </div>

            <Link
              href="/contact"
              className="button inline-flex rounded-[50px] border-2 border-black bg-black px-8 py-4 font-dmSans text-white after:bg-colorOrangyRed hover:border-colorOrangyRed hover:text-white"
            >
              Start a Project
            </Link>
          </div>

          <nav aria-label="Footer navigation" className="pt-10">
            <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
              {columns.map((column) => (
                <div key={column.title}>
                  <h3 className="font-raleway text-[14px] font-bold uppercase tracking-[0.12em] text-black">
                    {column.title}
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {column.links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="font-dmSans text-[14px] text-black/75 transition-colors hover:text-colorOrangyRed"
                        >
                          {link.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </nav>

          <div className="mt-10 h-[1px] w-full bg-black/10" />

          <div className="flex flex-col gap-3 py-7 text-center md:flex-row md:items-center md:justify-between md:text-left">
            <p className="font-dmSans text-[13px] text-colorCodGray/60">
              © {year} Devibi. All rights reserved.
              <span className="mx-2">·</span>
              UK Registered Company · Northern Ireland
            </p>
            <p className="font-dmSans text-[13px] text-colorCodGray/60">
              Senior-only product and engineering support for UK founders and firms.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer_01;
