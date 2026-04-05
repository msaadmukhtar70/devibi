'use client';
import FAQAccordion from "@/components/FAQAccordion";
import { SERVICES_FAQS } from "@/lib/page-faqs";

export default function ServicesAccordion() {
  return (
    <FAQAccordion
      items={SERVICES_FAQS}
      defaultOpenIndex={0}
      containerClassName="space-y-4"
      itemClassName="rounded-[24px] border border-black/8 bg-white/72 px-5 py-2 shadow-[0_12px_34px_rgba(25,25,25,0.05)]"
      buttonClassName="flex w-full items-center justify-between gap-6 rounded-[18px] py-4 text-left font-raleway text-[22px] font-semibold leading-[1.2] text-black transition-colors hover:text-colorOrangyRed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-colorOrangyRed focus-visible:ring-offset-2 lg:text-[28px]"
      answerClassName="pb-4 pr-8 font-dmSans text-[15px] leading-[1.7] text-black/68"
      iconClassName="inline-flex h-8 w-8 items-center justify-center rounded-full bg-colorOrangyRed/10 text-[22px] text-colorOrangyRed"
    />
  );
}
