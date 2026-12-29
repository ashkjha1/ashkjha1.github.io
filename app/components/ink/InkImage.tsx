import type { ImgHTMLAttributes } from "react";

// A painting with a day and a night version. CSS shows one; the hidden, lazy one is not downloaded.
// Phones get the smaller "-sm" copy.
export default function InkImage({ name, alt = "", className = "", phone = "(max-width: 700px)", ...rest }: { name: string; phone?: string } & ImgHTMLAttributes<HTMLImageElement>) {
  return (
    <>
      {[
        ["ink-day", name],
        ["ink-night", `${name}-night`],
      ].map(([theme, file]) => (
        <picture key={theme} className="contents">
          <source media={phone} srcSet={`/ink/${file}-sm.webp`} />
          <img src={`/ink/${file}.webp`} alt={alt} loading="lazy" className={`${theme} ${className}`} {...rest} />
        </picture>
      ))}
    </>
  );
}
