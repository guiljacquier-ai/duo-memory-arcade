import { useEffect, useState } from "react";
import { sfx } from "@/lib/sfx";

export function Typewriter({ text, speed = 32, onDone }: { text: string; speed?: number; onDone?: () => void }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    setN(0);
  }, [text]);
  useEffect(() => {
    if (n >= text.length) {
      onDone?.();
      return;
    }
    const id = setTimeout(() => {
      setN((v) => v + 1);
      if (n % 3 === 0) sfx.type();
    }, speed);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [n, text, speed]);
  return (
    <p className="min-h-[4.5rem] leading-relaxed" onClick={() => setN(text.length)}>
      {text.slice(0, n)}
      {n < text.length && <span className="animate-blink">▌</span>}
    </p>
  );
}
