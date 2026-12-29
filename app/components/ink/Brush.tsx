import InkImage from "./InkImage";

export function Brush({ color = "var(--ink-red)", width = 260 }: { color?: string; width?: number }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 260 18" className="block h-[18px] max-w-full" style={{ width }}>
      <path d="M3 12C50 5 120 3 196 6C222 7 244 5 257 2C246 8 232 10 214 11C150 9 80 11 18 16Z" fill={color} />
    </svg>
  );
}

export function Scene({ image, mark, title, line }: { image: string; mark: string; title: string; line: string }) {
  return (
    <div className="ink-scene">
      <InkImage name={image} className="ink-bg" />
      <div className="ink-over">
        <div className="ink-rise">
          <div className="flex items-end gap-4">
            <span aria-hidden="true" lang="ja" className="ink-mark">{mark}</span>
            <div>
              <h2 className="ink-brush text-[2.5rem] leading-tight">{title}</h2>
              <Brush color="var(--ink)" width={180} />
            </div>
          </div>
          <p className="mt-3.5 max-w-[30ch] text-xl leading-normal">{line}</p>
        </div>
      </div>
    </div>
  );
}
