import { Fragment } from "react";
import { marqueeWords } from "@/data/portfolio";

export default function Marquee() {
  const seq = [...marqueeWords, ...marqueeWords];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {seq.map((w, i) => (
          <Fragment key={i}>
            {w}
            <i>◆</i>
          </Fragment>
        ))}
      </div>
    </div>
  );
}
