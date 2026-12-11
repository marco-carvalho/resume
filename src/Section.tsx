import type { ReactNode } from "react";

interface SectionProps {
  title: string;
  className?: string;
  children: ReactNode;
}

const Section = ({ title, className, children }: SectionProps) => (
  <div className={className}>
    <div className="bg-black uppercase text-center text-white rounded mb-2 text-xl">
      <div className="font-bold p-1">{title}</div>
    </div>
    {children}
  </div>
);

export default Section;
