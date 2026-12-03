"use client";

import { useEffect, useRef } from "react";
import styles from "./CursorBuddy.module.css";

// SVG viewBox is 60x78; the feet sit at (30, 75).
const VIEW_W = 60;
const VIEW_H = 78;
const SCALE = 0.8;
const W = VIEW_W * SCALE;
const H = VIEW_H * SCALE;
const FEET_Y = 75;

const MAX_SPEED = 620; // px/s
const RESPONSE = 9; // how quickly velocity catches up to the desired velocity
const SIDE_GAP = 34; // stop this far to the side of the cursor
const BELOW_CURSOR = 40; // feet sit this far below the cursor, so the head is level with it

const ENABLE_QUERY = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/** A tiny cartoon of me that runs after the mouse cursor. Purely decorative. */
export default function CursorBuddy() {
  const rootRef = useRef<HTMLDivElement>(null);
  const rigRef = useRef<SVGGElement>(null);
  const flipRef = useRef<SVGGElement>(null);
  const headRef = useRef<SVGGElement>(null);
  const legLRef = useRef<SVGGElement>(null);
  const legRRef = useRef<SVGGElement>(null);
  const armLRef = useRef<SVGGElement>(null);
  const armRRef = useRef<SVGGElement>(null);

  useEffect(() => {
    if (!window.matchMedia(ENABLE_QUERY).matches) return;
    const root = rootRef.current;
    const rig = rigRef.current;
    const flip = flipRef.current;
    const head = headRef.current;
    const legL = legLRef.current;
    const legR = legRRef.current;
    const armL = armLRef.current;
    const armR = armRRef.current;
    if (!root || !rig || !flip || !head || !legL || !legR || !armL || !armR) return;

    // Start parked in the bottom-right corner until the cursor moves.
    const pos = { x: window.innerWidth - 60, y: window.innerHeight - 16 };
    const vel = { x: 0, y: 0 };
    const target = { ...pos };
    let cursorX = pos.x;
    let side = -1; // which side of the cursor to stand on
    let facing = -1;
    let phase = 0;
    let headAngle = 0;
    let headVel = 0;
    let prevVelX = 0;
    let frame = 0;
    let last = 0;

    const place = () => {
      root.style.transform = `translate3d(${pos.x - W / 2}px, ${pos.y - H}px, 0)`;
    };

    const setIdle = (idle: boolean) => {
      root.dataset.idle = idle ? "true" : "false";
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
      last = now;

      const dx = target.x - pos.x;
      const dy = target.y - pos.y;
      const dist = Math.hypot(dx, dy);

      // Run toward the target, easing off on arrival.
      const want = dist > 0.01 ? Math.min(MAX_SPEED, dist * 5) / dist : 0;
      const k = 1 - Math.exp(-dt * RESPONSE);
      vel.x += (dx * want - vel.x) * k;
      vel.y += (dy * want - vel.y) * k;
      pos.x += vel.x * dt;
      pos.y += vel.y * dt;

      const speed = Math.hypot(vel.x, vel.y);
      const run = clamp(speed / 260, 0, 1);
      phase += speed * dt * 0.11;

      if (Math.abs(vel.x) > 25) facing = Math.sign(vel.x);
      else if (Math.abs(cursorX - pos.x) > 4) facing = Math.sign(cursorX - pos.x);

      // The head is a damped spring kicked by horizontal acceleration: that's the wobble.
      const accelX = (vel.x - prevVelX) / dt;
      prevVelX = vel.x;
      headVel += (-170 * headAngle - 9 * headVel - accelX * 0.035 * facing) * dt;
      headAngle += headVel * dt;
      headAngle = clamp(headAngle, -28, 28);

      const swing = Math.sin(phase) * 40 * run;
      const bob = -Math.abs(Math.sin(phase)) * 3.2 * run;
      const lean = clamp(vel.x * 0.022, -14, 14);
      const squash = 1 + Math.sin(phase * 2) * 0.06 * run;

      rig.setAttribute(
        "transform",
        `translate(0 ${bob}) rotate(${lean} 30 ${FEET_Y}) translate(30 ${FEET_Y}) scale(${1 / squash} ${squash}) translate(-30 -${FEET_Y})`,
      );
      flip.setAttribute("transform", facing < 0 ? `translate(${VIEW_W} 0) scale(-1 1)` : "");
      head.setAttribute("transform", `rotate(${headAngle} 30 38)`);
      legL.setAttribute("transform", `rotate(${swing} 25 59)`);
      legR.setAttribute("transform", `rotate(${-swing} 35 59)`);
      armL.setAttribute("transform", `rotate(${-swing * 0.9} 19 44)`);
      armR.setAttribute("transform", `rotate(${swing * 0.9} 41 44)`);
      place();

      const settled = dist < 0.5 && speed < 4 && Math.abs(headAngle) < 0.2 && Math.abs(headVel) < 0.5;
      if (settled) {
        frame = 0;
        setIdle(true);
      } else {
        frame = requestAnimationFrame(tick);
      }
    };

    const wake = () => {
      if (frame) return;
      setIdle(false);
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      cursorX = e.clientX;
      // Only switch sides on a clear crossing, so small jiggles don't make it run back and forth.
      if (Math.abs(e.clientX - pos.x) > SIDE_GAP * 2) side = e.clientX > pos.x ? -1 : 1;
      target.x = clamp(e.clientX + side * SIDE_GAP, W / 2, window.innerWidth - W / 2);
      target.y = clamp(e.clientY + BELOW_CURSOR, H, window.innerHeight - 4);
      wake();
    };

    const onResize = () => {
      target.x = clamp(target.x, W / 2, window.innerWidth - W / 2);
      target.y = clamp(target.y, H, window.innerHeight - 4);
      wake();
    };

    place();
    setIdle(true);
    root.dataset.ready = "true";
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div ref={rootRef} className={styles.buddy} aria-hidden="true">
      <svg width={W} height={H} viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}>
        <ellipse className={styles.shadow} cx="30" cy="75.5" rx="12" ry="2.4" />
        <g ref={rigRef}>
          <g ref={flipRef}>
            <g className={styles.breathe}>
              {/* Legs and shoes */}
              <g ref={legLRef}>
                <rect x="22.5" y="57" width="5" height="15" rx="2" fill="#17171a" />
                <ellipse cx="26.2" cy="73" rx="3.8" ry="1.9" fill="#070707" />
              </g>
              <g ref={legRRef}>
                <rect x="32.5" y="57" width="5" height="15" rx="2" fill="#1d1d21" />
                <ellipse cx="36.2" cy="73" rx="3.8" ry="1.9" fill="#070707" />
              </g>

              {/* Suit, shirt and tie */}
              <rect x="26" y="36" width="8" height="6" fill="#a96f4e" />
              <path d="M17 60 L18 46 Q19 41 26 40 L34 40 Q41 41 42 46 L43 60 Z" fill="#1f1f23" />
              <path d="M26 40 L30 50 L34 40 Z" fill="#f4f4f4" />
              <path d="M29 41.5 L31 41.5 L31.8 43 L31 49 L30 50.5 L29 49 L28.2 43 Z" fill="#0b0b0c" />
              <path d="M26 40 L29.2 48.5 M34 40 L30.8 48.5" stroke="#3a3a40" strokeWidth="0.9" fill="none" />

              {/* Arms */}
              <g ref={armLRef}>
                <rect x="16.5" y="43" width="5" height="13" rx="2.5" fill="#26262b" />
                <circle cx="19" cy="57" r="2.4" fill="#c68863" />
              </g>
              <g ref={armRRef}>
                <rect x="38.5" y="43" width="5" height="13" rx="2.5" fill="#26262b" />
                <circle cx="41" cy="57" r="2.4" fill="#c68863" />
              </g>

              {/* Head */}
              <g ref={headRef}>
                <ellipse cx="16.5" cy="25" rx="2.6" ry="3.4" fill="#b97b58" />
                <ellipse cx="43.5" cy="25" rx="2.6" ry="3.4" fill="#b97b58" />
                <ellipse cx="30" cy="24.5" rx="14" ry="15" fill="#c68863" />
                <path
                  d="M17.5 30 C19 37 24 40.5 30 40.5 C36 40.5 41 37 42.5 30 C40 34 36 35.6 30 35.6 C24 35.6 20 34 17.5 30 Z"
                  fill="#2a2420"
                  opacity="0.88"
                />
                <path d="M25.6 31.2 Q30 29 34.4 31.2" stroke="#221d1a" strokeWidth="1.7" strokeLinecap="round" fill="none" />
                <path d="M27.6 33.3 Q30 34 32.4 33.3" stroke="#6b3d2e" strokeWidth="0.9" strokeLinecap="round" fill="none" />
                <path d="M30 24 Q31.8 27.6 29 28.3" stroke="#a5694a" strokeWidth="0.9" strokeLinecap="round" fill="none" />
                <path d="M21.5 20 L27 20.7 M33 20.7 L38.5 20" stroke="#161616" strokeWidth="1.6" strokeLinecap="round" />
                <g className={styles.eyes}>
                  <ellipse cx="24.5" cy="24" rx="1.4" ry="1.6" fill="#141414" />
                  <ellipse cx="35.5" cy="24" rx="1.4" ry="1.6" fill="#141414" />
                </g>
                <circle cx="21.3" cy="29.3" r="0.7" fill="#3a2418" />
                <path
                  d="M15.6 24 C14.5 11 21 6.5 30.5 6.5 C40 6.5 45.5 11 44.4 24 C43.5 18.5 41 15.5 36 14.5 C31 13.6 25 15 21.5 13.6 C19 15.5 16.8 18.5 15.6 24 Z"
                  fill="#161616"
                />
              </g>
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}
