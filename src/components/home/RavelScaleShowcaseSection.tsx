"use client";

import { useEffect, useRef } from "react";
import { scrollToSelector } from "@/lib/chat-constants";

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

export default function RavelScaleShowcaseSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const visual1Ref = useRef<HTMLDivElement | null>(null);
  const visual2Ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const path = pathRef.current;
    const svg = svgRef.current;
    if (!section || !path || !svg) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let totalLen = 0;
    let secTop = 0;
    let secHeight = 1;
    let rafId = 0;

    function buildThread() {
      if (!section || !path || !svg || !visual1Ref.current || !visual2Ref.current) return;
      const rect = section.getBoundingClientRect();
      const W = rect.width;
      const H = rect.height;
      secTop = rect.top + window.scrollY;
      secHeight = Math.max(1, H);

      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      const strokeW = Math.max(5, W * 0.0065);
      path.setAttribute("stroke-width", strokeW.toFixed(2));

      const isMobile = W <= 760;
      const startX = isMobile ? W - 9 : W - 26;

      const r1 = visual1Ref.current.getBoundingClientRect();
      const r2 = visual2Ref.current.getBoundingClientRect();
      const p1 = { x: r1.left - rect.left + r1.width / 2, y: r1.top - rect.top + r1.height / 2 };
      const p2 = { x: r2.left - rect.left + r2.width / 2, y: r2.top - rect.top + r2.height / 2 };

      const pts: { x: number; y: number }[] = isMobile
        ? [
            { x: startX, y: 0 },
            p1,
            { x: startX, y: p1.y + (p2.y - p1.y) * 0.45 },
            p2,
            { x: startX, y: H },
          ]
        : [
            { x: startX, y: 0 },
            p1,
            p2,
            { x: W * 0.5, y: H },
          ];

      let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1];
        const b = pts[i];
        const m = (b.y - a.y) * 0.55;
        d += ` C ${a.x.toFixed(1)} ${(a.y + m).toFixed(1)}, ${b.x.toFixed(1)} ${(b.y - m).toFixed(1)}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
      }

      path.setAttribute("d", d);
      totalLen = path.getTotalLength();
      path.style.strokeDasharray = `${totalLen}`;
      if (reducedMotion) {
        path.style.strokeDashoffset = "0";
      } else {
        updateDash();
      }
    }

    function updateDash() {
      if (!path || totalLen <= 0) return;
      if (reducedMotion) {
        path.style.strokeDashoffset = "0";
        return;
      }
      const prog = clamp((window.scrollY + window.innerHeight * 0.72 - secTop) / secHeight, 0, 1);
      path.style.strokeDashoffset = `${(totalLen * (1 - prog)).toFixed(1)}`;
    }

    function onScroll() {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateDash);
    }

    buildThread();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", buildThread, { passive: true });
    window.addEventListener("load", buildThread, { passive: true });
    document.fonts?.ready.then(buildThread).catch(() => {});

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", buildThread);
      window.removeEventListener("load", buildThread);
    };
  }, []);

  return (
    <section id="equipos" ref={sectionRef}>
      {/* Self-drawing Continuous Crimson Balance Thread */}
      <svg id="yarn" ref={svgRef} aria-hidden="true">
        <path
          ref={pathRef}
          fill="none"
          stroke="#c8101a"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <div className="equipos-inner">
        <h2
          className="ravel-h"
          style={{ fontSize: "clamp(46px, 8.6vw, 160px)" }}
        >
          Dos escalas.
          <br />
          Un mismo rigor.
        </h2>

        {/* Row 1: Home, Kitchen, Specialty Coffee & Smart Bioimpedance (#precision-hogar) */}
        <article id="precision-hogar" className="row">
          <div ref={visual1Ref} className="row-visual">
            <svg
              viewBox="0 0 600 600"
              width="1000"
              height="1000"
              className="h-auto w-full max-w-[520px] drop-shadow-[0_24px_38px_rgba(16,13,12,0.18)]"
              role="img"
              aria-label="Ilustración técnica de balanza digital barista con temporizador de 0.1 gramos junto a báscula inteligente de vidrio templado"
            >
              {/* Smart Bathroom Scale behind */}
              <rect x="245" y="75" width="280" height="290" rx="28" fill="#ffffff" stroke="#100d0c" strokeWidth="5" />
              <rect x="305" y="108" width="160" height="44" rx="10" fill="#0a2a9c" />
              <text x="385" y="138" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="900">
                67.8 kg
              </text>
              {/* ITO Subtle Quadrant Lines */}
              <line x1="385" y1="175" x2="385" y2="335" stroke="#0a2a9c" strokeWidth="2.5" strokeOpacity="0.25" />
              <line x1="275" y1="255" x2="495" y2="255" stroke="#0a2a9c" strokeWidth="2.5" strokeOpacity="0.25" />

              {/* Precision Barista / Kitchen Scale foreground */}
              <rect x="65" y="235" width="330" height="285" rx="26" fill="#100d0c" />
              <rect x="92" y="262" width="276" height="162" rx="14" fill="#ece0d8" />
              {/* Silicone thermal pad grooves */}
              {[290, 315, 340, 365, 390].map((y) => (
                <line key={y} x1="120" y1={y} x2="340" y2={y} stroke="#100d0c" strokeWidth="3" strokeOpacity="0.16" />
              ))}
              {/* LED Barista Readout */}
              <rect x="98" y="444" width="264" height="52" rx="10" fill="#000000" />
              <text x="122" y="478" fill="#c8101a" fontSize="22" fontWeight="900">
                00:28
              </text>
              <text x="342" y="479" textAnchor="end" fill="#ffffff" fontSize="25" fontWeight="900">
                36.0 g
              </text>
              {/* Espresso Ceramic Cup Silhouette */}
              <circle cx="230" cy="343" r="48" fill="#ffffff" stroke="#100d0c" strokeWidth="4.5" />
              <circle cx="230" cy="343" r="32" fill="#7a4a00" />
            </svg>
          </div>

          <div className="row-copy">
            <h3>Hogar y Barista.</h3>
            <p>
              Cocina al gramo, masa madre con porcentaje panadero, extracciones de café al 0.1 g y
              bioimpedancia doméstica de doble frecuencia con Renpho, Xiaomi, Etekcity, Timemore y
              Withings.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => scrollToSelector({ useCase: "cocina-reposteria" })}
                className="btn"
              >
                Abrir selector
              </button>
              <a href="/categoria/basculas-inteligentes-bano/" className="more">
                Ver bioimpedancia
              </a>
            </div>
          </div>
        </article>

        {/* Row 2: Precision 0.001g, Legal Commerce & Industrial Platforms (#pesaje-profesional) */}
        <article id="pesaje-profesional" className="row">
          <div
            className="row-copy row-pro-copy"
            style={{ paddingLeft: "clamp(0px, 5vw, 90px)" }}
          >
            <h3>Negocio y Lab.</h3>
            <p>
              Miligrameras 0.001 g para joyería, balanzas comerciales peso-precio-importe con
              homologación CE y plataformas industriales de hasta 500 kg con Kern, Ohaus, Baxtran,
              Rhino y Steinberg.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => scrollToSelector({ useCase: "comercio-tiendas" })}
                className="btn"
              >
                Configurar equipo
              </button>
              <a href="/categoria/balanzas-precision-joyeria-laboratorio/" className="more">
                Explorar precisión 0.001 g
              </a>
            </div>
          </div>

          <div
            ref={visual2Ref}
            className="row-visual row-pro-visual"
            style={{ order: 2 }}
          >
            <svg
              viewBox="0 0 600 600"
              width="1000"
              height="1000"
              className="h-auto w-full max-w-[520px] drop-shadow-[0_24px_38px_rgba(16,13,12,0.18)]"
              role="img"
              aria-label="Ilustración técnica de balanza analítica con cabina cortavientos y juego de pesas patrón de calibración en latón OIML"
            >
              {/* Analytical Balance Glass Draft Shield */}
              <rect x="95" y="105" width="265" height="225" rx="18" fill="#ffffff" fillOpacity="0.65" stroke="#100d0c" strokeWidth="5" />
              {/* Stainless Analytical Weighing Pan */}
              <ellipse cx="228" cy="285" rx="76" ry="16" fill="#d8cfc8" stroke="#100d0c" strokeWidth="4" />
              <rect x="218" y="295" width="20" height="35" fill="#100d0c" />
              {/* Analytical Base & Readout */}
              <path d="M75 330 L380 330 L405 465 L50 465 Z" fill="#100d0c" stroke="#100d0c" strokeWidth="4" />
              <rect x="108" y="366" width="238" height="62" rx="10" fill="#0a2a9c" />
              <text x="328" y="408" textAnchor="end" fill="#ffffff" fontSize="28" fontWeight="900">
                100.000 g
              </text>

              {/* Brass OIML Calibration Weights */}
              <rect x="425" y="295" width="94" height="170" rx="14" fill="#c9953b" stroke="#100d0c" strokeWidth="4.5" />
              <rect x="448" y="255" width="48" height="42" rx="12" fill="#7a4a00" stroke="#100d0c" strokeWidth="4" />
              <text x="472" y="395" textAnchor="middle" fill="#100d0c" fontSize="22" fontWeight="900">
                M1
              </text>

              {/* Certification Seal */}
              <circle cx="485" cy="185" r="44" fill="#c8101a" fillOpacity="0.14" stroke="#c8101a" strokeWidth="3.5" />
              <text x="485" y="192" textAnchor="middle" fill="#c8101a" fontSize="20" fontWeight="900">
                0.001g
              </text>
            </svg>
          </div>
        </article>
      </div>
    </section>
  );
}
