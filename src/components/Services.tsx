"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { services } from "@/lib/content";

type Layer = { id: number; index: number; shown: boolean };

export function Services() {
  const [open, setOpen] = useState(0);
  const [layers, setLayers] = useState<Layer[]>([{ id: 0, index: 0, shown: true }]);
  const nextId = useRef(1);

  function select(i: number) {
    if (i === open) return;
    setOpen(i);
    const id = nextId.current++;
    setLayers((ls) => [...ls, { id, index: i, shown: false }]);
  }

  // Quando la nuova foto è caricata la scopriamo dall'alto; poi togliamo quelle sotto.
  function onLoaded(id: number) {
    requestAnimationFrame(() =>
      setLayers((ls) => ls.map((l) => (l.id === id ? { ...l, shown: true } : l))),
    );
    setTimeout(() => setLayers((ls) => {
      const at = ls.findIndex((x) => x.id === id);
      return at < 0 ? ls : ls.slice(at);
    }), 1100);
  }

  return (
    <div className="srv-grid">
      <div className="acc">
        {services.map((s, i) => {
          const isOpen = i === open;
          return (
            <div key={s.title} className={`acc-item${isOpen ? " open" : ""}`}>
              <h3>
                <button type="button" aria-expanded={isOpen} aria-controls={`srv-${i}`} onClick={() => select(i)}>
                  <span className="n">0{i + 1}.</span>
                  {s.title}
                  <span className="pm" aria-hidden="true">+</span>
                </button>
              </h3>
              <div id={`srv-${i}`} className="srv-body" hidden={!isOpen}>
                {s.body}
                <div className="tags">
                  {s.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="srv-img reveal-img" data-reveal="">
        <div className="reveal-inner">
          {layers.map((l, k) => (
            <Image
              key={l.id}
              src={services[l.index].image.src}
              alt={services[l.index].image.alt}
              fill
              sizes="(max-width: 960px) 100vw, 40vw"
              loading={k === 0 ? "lazy" : "eager"}
              className={k === 0 ? "" : `next${l.shown ? " go" : ""}`}
              onLoad={k === 0 ? undefined : () => onLoaded(l.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
