import type { ImgHTMLAttributes } from "react";

// A painting with a day and a night version. CSS shows one; the hidden, lazy one is not downloaded.
export default function InkImage({ name, alt = "", className = "", ...rest }: { name: string } & ImgHTMLAttributes<HTMLImageElement>) {
  return (
    <>
      {[
        ["ink-day", `/ink/${name}.webp`],
        ["ink-night", `/ink/${name}-night.webp`],
      ].map(([theme, src]) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={theme} src={src} alt={alt} loading="lazy" className={`${theme} ${className}`} {...rest} />
      ))}
    </>
  );
}
