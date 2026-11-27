"use client";

import { useEffect, useRef } from "react";

/**
 * Tutte le animazioni della pagina in un solo posto:
 * loader "1 di 1", sequenza dell'hero, reveal allo scroll, conteggio numeri,
 * parallax, nastro dei materiali, cursore e pulsanti magnetici.
 * Senza JavaScript o con "riduci movimento" la pagina resta tutta visibile.
 */
export function Motion() {
  const cursor = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const $$ = (s: string) => [...document.querySelectorAll<HTMLElement>(s)];
    const cleanups: (() => void)[] = [];
    const on = <K extends keyof WindowEventMap>(t: Window, ev: K, fn: (e: WindowEventMap[K]) => void) => {
      t.addEventListener(ev, fn as EventListener, { passive: true });
      cleanups.push(() => t.removeEventListener(ev, fn as EventListener));
    };

    /* Wordmark a tutta larghezza */
    const fit = () =>
      $$(".wordmark, .foot-wm").forEach((el) => {
        const inner = el.querySelector<HTMLElement>(".wm-in");
        if (!inner) return;
        el.style.fontSize = "100px";
        const cs = getComputedStyle(el);
        const avail = el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
        let size = ((100 * avail) / inner.getBoundingClientRect().width) * 0.985;
        // Nell'hero il nome non deve superare il 42% dell'altezza visibile (schermi bassi e larghi).
        if (el.classList.contains("wordmark")) size = Math.min(size, innerHeight * 0.42);
        el.style.fontSize = `${size}px`;
      });
    fit();
    document.fonts.ready.then(fit);
    on(window, "resize", fit);

    /* Conteggio numeri */
    const count = (el: HTMLElement) => {
      if (el.dataset.done || reduce) return;
      el.dataset.done = "1";
      const to = Number(el.dataset.count);
      const t0 = performance.now();
      const step = (t: number) => {
        const p = Math.min(1, (t - t0) / 1600);
        el.textContent = String(Math.round(to * (1 - Math.pow(1 - p, 4))));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    /* Loader → sequenza hero */
    const timers: number[] = [];
    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      root.classList.add("loaded");
      $$(".hero [data-split], .hero .fade").forEach((el) => {
        // I testi dell'hero entrano mentre il loader si alza: un solo ingresso, non due.
        const d = reduce ? 0 : Math.max(0, Number(el.dataset.delay ?? 0) - 900);
        timers.push(window.setTimeout(() => el.classList.add("is-in"), d));
      });
    };
    if (reduce) start();
    else Promise.all([document.fonts.ready, new Promise((r) => setTimeout(r, 1100))]).then(start);
    cleanups.push(() => timers.forEach(clearTimeout));

    /* Reveal allo scroll. Si osserva l'elemento esterno (mai ritagliato):
       il clip-path sta sull'interno, altrimenti l'observer non lo vede mai entrare. */
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          el.classList.add("is-in");
          el.querySelectorAll<HTMLElement>("[data-count]").forEach(count);
          io.unobserve(el);
        }),
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    $$("main [data-split], main .fade, footer [data-split], footer .fade, [data-reveal]").forEach((el) =>
      io.observe(el),
    );
    cleanups.push(() => io.disconnect());

    /* Scroll: parallax hero, deriva del wordmark, nastro materiali */
    const media = document.getElementById("heroMedia");
    const inner = document.getElementById("heroInner");
    const wm = document.getElementById("wm");
    const mq = document.getElementById("mq");
    let x = 0,
      vel = 0,
      lastY = scrollY,
      raf = 0;
    const frame = () => {
      const y = scrollY,
        h = innerHeight;
      if (!reduce && y < h * 1.2) {
        if (media) media.style.transform = `translate3d(0,${y * 0.35}px,0)`;
        if (wm) wm.style.transform = `translate3d(0,${y * -0.12}px,0) scale(${1 - (y / h) * 0.06})`;
        if (inner) inner.style.opacity = String(1 - Math.min(1, y / (h * 0.75)));
      }
      vel += (y - lastY - vel) * 0.12;
      lastY = y;
      if (!reduce && mq) {
        x -= 0.6 + Math.abs(vel) * 0.25;
        const w = mq.scrollWidth / 2;
        if (-x >= w) x += w;
        mq.style.transform = `translate3d(${x}px,0,0) skewX(${Math.max(-8, Math.min(8, -vel * 0.25))}deg)`;
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    cleanups.push(() => cancelAnimationFrame(raf));

    /* Cursore e pulsanti magnetici (solo mouse) */
    const cur = cursor.current;
    if (cur && matchMedia("(pointer:fine)").matches && !reduce) {
      let mx = innerWidth / 2,
        my = innerHeight / 2,
        cx = mx,
        cy = my,
        craf = 0;
      on(window, "mousemove", (e) => {
        mx = e.clientX;
        my = e.clientY;
      });
      const loop = () => {
        cx += (mx - cx) * 0.18;
        cy += (my - cy) * 0.18;
        cur.style.transform = `translate3d(${cx}px,${cy}px,0)`;
        craf = requestAnimationFrame(loop);
      };
      craf = requestAnimationFrame(loop);
      cleanups.push(() => cancelAnimationFrame(craf));

      const label = cur.querySelector("span")!;
      const over = (e: Event) => {
        const t = (e.target as Element).closest<HTMLElement>("[data-cursor], a, button");
        cur.classList.toggle("big", !!t?.dataset.cursor);
        cur.classList.toggle("hide", !!t && !t.dataset.cursor);
        if (t?.dataset.cursor) label.textContent = t.dataset.cursor;
      };
      document.addEventListener("mouseover", over);
      cleanups.push(() => document.removeEventListener("mouseover", over));

      $$(".magnetic").forEach((b) => {
        const move = (e: MouseEvent) => {
          const r = b.getBoundingClientRect();
          b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px,${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
        };
        const leave = () => {
          b.style.transition = "transform .7s cubic-bezier(.16,1,.3,1)";
          b.style.transform = "";
          window.setTimeout(() => (b.style.transition = ""), 700);
        };
        b.addEventListener("mousemove", move);
        b.addEventListener("mouseleave", leave);
        cleanups.push(() => {
          b.removeEventListener("mousemove", move);
          b.removeEventListener("mouseleave", leave);
        });
      });
    }

    return () => cleanups.forEach((c) => c());
  }, []);

  return (
    <>
      <div className="loader" aria-hidden="true">
        <div className="num">
          <span>1</span>
          <span className="di">di</span>
          <span>1</span>
        </div>
        <div className="bar">
          <i />
        </div>
        <div className="cap">Unodiuno Studio · Gallarate</div>
      </div>
      <div className="cursor" ref={cursor} aria-hidden="true">
        <span>Vedi</span>
      </div>
    </>
  );
}
