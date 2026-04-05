'use client';
import FAQAccordion from "@/components/FAQAccordion";
import { SERVICES_FAQS } from "@/lib/page-faqs";

export default function ServicesAccordion() {
  return (
    <FAQAccordion
      items={SERVICES_FAQS}
      defaultOpenIndex={0}
      containerClassName="accordion"
      itemClassName="border-b border-[#DBD6CF] pb-6 pt-6 first:pt-0 last:border-b-0 last:pb-0"
      buttonClassName="w-full flex items-center justify-between gap-6 text-left font-raleway text-xl font-semibold leading-[1.2] -tracking-[0.5px] text-black transition-colors hover:text-colorOrangyRed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-colorOrangyRed focus-visible:ring-offset-2 rounded lg:text-[28px]"
      answerClassName="font-dmSans text-[15px] leading-[1.7] text-[#2C2C2C]"
    />
  );
}
