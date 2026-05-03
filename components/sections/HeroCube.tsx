"use client";

import { useEffect, useRef, useState } from "react";
import type {
  MouseEvent as ReactMouseEvent,
  TouchEvent as ReactTouchEvent,
  ReactNode,
} from "react";
import { motion } from "framer-motion";

type FaceData = {
  key: string;
  title: string;
  desc: string;
  accent: string;
  accentRgb: string;
  bg: string;
  icon: ReactNode;
};

const HALF = "calc(var(--cube-size) / 2)";
const SIZE = "var(--cube-size)";

function BackendIcon() {
  return (
    <svg
      width={26}
      height={26}
      viewBox="0 0 26 26"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <polyline points="9 7 4 13 9 19" />
      <polyline points="17 7 22 13 17 19" />
      <line x1="15" y1="5" x2="11" y2="21" />
    </svg>
  );
}

function EducatorIcon() {
  return (
    <svg
      width={26}
      height={26}
      viewBox="0 0 26 26"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M3 21 C 8 21, 8 5, 13 5 S 18 21, 23 21" />
    </svg>
  );
}

function DataIcon() {
  return (
    <svg
      width={26}
      height={26}
      viewBox="0 0 26 26"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      aria-hidden
    >
      <line x1="6" y1="21" x2="6" y2="15" />
      <line x1="13" y1="21" x2="13" y2="10" />
      <line x1="20" y1="21" x2="20" y2="5" />
    </svg>
  );
}

function ConsultantIcon() {
  return (
    <svg
      width={26}
      height={26}
      viewBox="0 0 26 26"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <circle cx="13" cy="13" r="9" />
      <line x1="13" y1="2.5" x2="13" y2="6" />
      <line x1="13" y1="20" x2="13" y2="23.5" />
      <line x1="2.5" y1="13" x2="6" y2="13" />
      <line x1="20" y1="13" x2="23.5" y2="13" />
    </svg>
  );
}

const FACES: FaceData[] = [
  {
    key: "front",
    // TODO: i18n
    title: "Backend Engineer",
    // TODO: i18n
    desc: "Production APIs, cloud systems & data pipelines",
    accent: "#CC2936",
    accentRgb: "204, 41, 54",
    bg: "#0f0608",
    icon: <BackendIcon />,
  },
  {
    key: "right",
    // TODO: i18n
    title: "Educator",
    // TODO: i18n
    desc: "Math, econometrics & Python at Uniandes",
    accent: "#E8A23A",
    accentRgb: "232, 162, 58",
    bg: "#100d06",
    icon: <EducatorIcon />,
  },
  {
    key: "back",
    // TODO: i18n
    title: "Data Scientist",
    // TODO: i18n
    desc: "ML models, frequency-severity & anomaly detection",
    accent: "#4DB8E8",
    accentRgb: "77, 184, 232",
    bg: "#060b10",
    icon: <DataIcon />,
  },
  {
    key: "left",
    // TODO: i18n
    title: "Consultant",
    // TODO: i18n
    desc: "Tax audit systems, BI dashboards & cloud deployment",
    accent: "#3FB97A",
    accentRgb: "63, 185, 122",
    bg: "#060f09",
    icon: <ConsultantIcon />,
  },
];

const FACE_TRANSFORMS: string[] = [
  `translateZ(${HALF})`,
  `rotateY(90deg) translateZ(${HALF})`,
  `rotateY(180deg) translateZ(${HALF})`,
  `rotateY(-90deg) translateZ(${HALF})`,
];

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export default function HeroCube() {
  const cubeRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);

  const stateRef = useRef({
    rotY: 0,
    speed: 0.28,
    autoRotate: true,
    targetY: null as number | null,
    isDragging: false,
    dragStartX: 0,
    dragBaseY: 0,
    lastX: 0,
    velX: 0,
  });

  const [currentFace, setCurrentFace] = useState<number>(0);
  const [grabbing, setGrabbing] = useState<boolean>(false);

  // RAF loop — owns DOM transform + face detection
  useEffect(() => {
    const cube = cubeRef.current;
    if (!cube) return;

    const tick = () => {
      const s = stateRef.current;

      if (!s.isDragging) {
        if (s.targetY !== null) {
          s.rotY = lerp(s.rotY, s.targetY, 0.09);
          if (Math.abs(s.rotY - s.targetY) < 0.1) {
            s.rotY = s.targetY;
            s.targetY = null;
          }
        } else if (s.autoRotate) {
          s.rotY -= s.speed;
        } else {
          s.rotY -= s.velX;
          s.velX *= 0.88;
        }
      }

      cube.style.transform = `rotateY(${s.rotY}deg)`;

      const norm = ((-s.rotY % 360) + 360) % 360;
      const face = Math.round(norm / 90) % 4;
      setCurrentFace((prev) => (prev !== face ? face : prev));

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Window-level drag listeners (mouse + touch)
  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      const s = stateRef.current;
      if (!s.isDragging) return;
      const dx = e.clientX - s.lastX;
      s.velX = dx * 0.4;
      s.rotY = s.dragBaseY + (e.clientX - s.dragStartX) * 0.55;
      s.lastX = e.clientX;
    };

    const onMouseUp = () => {
      const s = stateRef.current;
      if (!s.isDragging) return;
      s.isDragging = false;
      setGrabbing(false);
    };

    const onTouchMove = (e: TouchEvent) => {
      const s = stateRef.current;
      if (!s.isDragging) return;
      const x = e.touches[0].clientX;
      const dx = x - s.lastX;
      s.velX = dx * 0.4;
      s.rotY = s.dragBaseY + (x - s.dragStartX) * 0.55;
      s.lastX = x;
      e.preventDefault();
    };

    const onTouchEnd = () => {
      const s = stateRef.current;
      if (!s.isDragging) return;
      s.isDragging = false;
      s.autoRotate = true;
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, []);

  const onMouseDown = (e: ReactMouseEvent<HTMLDivElement>) => {
    const s = stateRef.current;
    s.isDragging = true;
    s.autoRotate = false;
    s.dragStartX = e.clientX;
    s.dragBaseY = s.rotY;
    s.lastX = e.clientX;
    s.velX = 0;
    setGrabbing(true);
  };

  const onTouchStart = (e: ReactTouchEvent<HTMLDivElement>) => {
    const s = stateRef.current;
    const x = e.touches[0].clientX;
    s.isDragging = true;
    s.autoRotate = false;
    s.dragStartX = x;
    s.dragBaseY = s.rotY;
    s.lastX = x;
    s.velX = 0;
  };

  const onMouseEnter = () => {
    const s = stateRef.current;
    s.autoRotate = false;
    s.targetY = null;
  };

  const onMouseLeave = () => {
    const s = stateRef.current;
    if (!s.isDragging) {
      s.autoRotate = true;
    }
  };

  const snapTo = (f: number) => {
    const s = stateRef.current;
    const target = -f * 90;
    const currentMod = ((s.rotY % 360) + 360) % 360;
    const targetMod = ((target % 360) + 360) % 360;
    let delta = currentMod - targetMod;
    if (delta <= 0) delta += 360;
    s.targetY = s.rotY - delta;
    s.autoRotate = false;
  };

  return (
    <div className="w-full flex flex-col items-center gap-8 [--cube-size:160px] md:[--cube-size:190px] lg:[--cube-size:220px]">
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
      >
        <div
          onMouseDown={onMouseDown}
          onTouchStart={onTouchStart}
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
          style={{
            perspective: `calc(${SIZE} * 4)`,
            width: SIZE,
            height: SIZE,
            cursor: grabbing ? "grabbing" : "grab",
            userSelect: "none",
          }}
        >
          <div
            ref={cubeRef}
            style={{
              width: SIZE,
              height: SIZE,
              position: "relative",
              transformStyle: "preserve-3d",
              willChange: "transform",
              transform: "rotateY(0deg)",
            }}
          >
            {FACES.map((f, idx) => (
              <Face key={f.key} data={f} transform={FACE_TRANSFORMS[idx]} />
            ))}
            <div
              aria-hidden
              style={{
                position: "absolute",
                inset: 0,
                background: "#0a0a0a",
                border: "1px solid rgba(255,255,255,0.05)",
                borderRadius: 4,
                backfaceVisibility: "hidden",
                transform: `rotateX(90deg) translateZ(${HALF})`,
              }}
            />
            <div
              aria-hidden
              style={{
                position: "absolute",
                inset: 0,
                background: "#0a0a0a",
                border: "1px solid rgba(255,255,255,0.05)",
                borderRadius: 4,
                backfaceVisibility: "hidden",
                transform: `rotateX(-90deg) translateZ(${HALF})`,
              }}
            />
          </div>
        </div>
      </motion.div>

      <div className="flex items-center justify-center" style={{ gap: 10 }}>
        {FACES.map((f, idx) => (
          <button
            key={f.key}
            onClick={() => snapTo(idx)}
            // TODO: i18n on aria-label
            aria-label={`Snap to ${f.title}`}
            className="rounded-full border-0 cursor-pointer p-0 transition-all duration-300 scale-100 hover:scale-[1.4]"
            style={{
              width: 7,
              height: 7,
              background:
                currentFace === idx ? f.accent : "rgba(255,255,255,0.15)",
            }}
          />
        ))}
      </div>

    </div>
  );
}

function Face({ data, transform }: { data: FaceData; transform: string }) {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: data.bg,
        border: `1px solid rgba(${data.accentRgb}, 0.40)`,
        borderRadius: 4,
        backfaceVisibility: "hidden",
        transform,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 14,
        padding: 16,
      }}
    >
      <div
        style={{
          width: 54,
          height: 54,
          borderRadius: "50%",
          background: `rgba(${data.accentRgb}, 0.12)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: data.accent,
        }}
      >
        {data.icon}
      </div>
      <div
        className="font-mono uppercase"
        style={{
          fontSize: 10,
          fontWeight: 500,
          letterSpacing: "0.15em",
          color: data.accent,
        }}
      >
        {/* TODO: i18n */}
        {data.title}
      </div>
      <div
        className="font-sans text-center"
        style={{
          fontSize: 11.5,
          fontWeight: 300,
          lineHeight: 1.6,
          color: "rgba(232,232,232,0.6)",
          maxWidth: 155,
        }}
      >
        {/* TODO: i18n */}
        {data.desc}
      </div>
    </div>
  );
}
