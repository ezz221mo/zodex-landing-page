// Small animated components written in the style of React Bits (reactbits.dev): BlurText, ShinyText, SpotlightCard, Marquee, Typewriter.
import React, { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

export function BlurText({ text, className = "", wordClass = "", delay = 0.08 }) {
  const words = text.split(" ");
  return (
    <span className={className} aria-label={text}>
      {words.map((w, i) => (
        <motion.span key={w + i} aria-hidden="true" className={`inline-block ${wordClass}`}
          initial={{ filter: "blur(12px)", opacity: 0, y: 24 }}
          animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: i * delay, ease: "easeOut" }}>
          {w}{i < words.length - 1 ? "\u00A0" : ""}
        </motion.span>
      ))}
    </span>
  );
}

export function ShinyText({ children, className = "" }) {
  return <span className={`shiny ${className}`}>{children}</span>;
}

export function SpotlightCard({ children, className = "" }) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: -400, y: -400 });
  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}
      onMouseMove={(e) => { const r = ref.current.getBoundingClientRect(); setPos({ x: e.clientX - r.left, y: e.clientY - r.top }); }}
      onMouseLeave={() => setPos({ x: -400, y: -400 })}>
      <div className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{ background: `radial-gradient(320px circle at ${pos.x}px ${pos.y}px, rgba(224,144,63,.20), transparent 70%)` }} />
      {children}
    </div>
  );
}

export function Marquee({ items }) {
  const list = items.concat(items);
  return (
    <div className="overflow-hidden" style={{ maskImage: "linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent)", WebkitMaskImage: "linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent)" }}>
      <div className="marquee-track">
        {list.map((s, i) => (
          <span key={i} className={`whitespace-nowrap rounded-full px-5 py-2 text-[15px] font-semibold border ${i % 3 === 0 ? "bg-orange-600/15 border-orange-300/30" : "bg-green-600/20 border-green-300/30"}`}>{s}</span>
        ))}
      </div>
    </div>
  );
}

export function Typewriter({ words }) {
  const [text, setText] = useState("");
  useEffect(() => {
    let w = 0, i = 0, del = false, id;
    const tick = () => {
      const word = words[w];
      if (!del) {
        i++; setText(word.slice(0, i));
        if (i === word.length) { del = true; id = setTimeout(tick, 1300); return; }
        id = setTimeout(tick, 110);
      } else {
        i--; setText(word.slice(0, i));
        if (i === 0) { del = false; w = (w + 1) % words.length; id = setTimeout(tick, 350); return; }
        id = setTimeout(tick, 55);
      }
    };
    tick();
    return () => clearTimeout(id);
  }, [words]);
  return <span aria-live="polite"><span dir="auto">{text}</span><span className="caret" /></span>;
}
