import type { ReactNode } from "react";
import Reveal from "./Reveal";

interface SectionHeadProps {
  num: string;
  title: ReactNode;
  children: ReactNode;
}

export default function SectionHead({ num, title, children }: SectionHeadProps) {
  return (
    <Reveal className="sec-head">
      <div>
        <p className="num">{num}</p>
        <h2>{title}</h2>
      </div>
      <p>{children}</p>
    </Reveal>
  );
}
