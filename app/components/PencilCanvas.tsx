"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Eraser, Pencil, Trash2 } from "lucide-react";

interface Point {
  x: number;
  y: number;
}

interface TrailPoint extends Point {
  t: number;
}

interface Stroke {
  id: number;
  color: string;
  width: number;
  points: Point[];
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
}

const TRAIL_TTL_MS = 620;
const MAX_TRAIL_LENGTH_PX = 250;
const ERASER_RADIUS_PX = 20;
const EMA_ALPHA = 0.55;
const INTERACTIVE_SELECTOR =
  'a, button, input, textarea, select, label, [role="button"], [role="tab"], [data-no-draw]';

const INK_COLORS = [
  { label: "Graphite", value: "#18181b" },
  { label: "Orange", value: "#ea580c" },
  { label: "Cobalt", value: "#2563eb" },
  { label: "Emerald", value: "#059669" },
];

function computeBounds(points: Point[]) {
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;

  for (const p of points) {
    if (p.x < minX) minX = p.x;
    if (p.y < minY) minY = p.y;
    if (p.x > maxX) maxX = p.x;
    if (p.y > maxY) maxY = p.y;
  }

  return { minX, minY, maxX, maxY };
}

function distToSegmentSq(
  px: number,
  py: number,
  ax: number,
  ay: number,
  bx: number,
  by: number
) {
  const dx = bx - ax;
  const dy = by - ay;
  const lenSq = dx * dx + dy * dy;
  if (lenSq === 0) {
    const ex = px - ax;
    const ey = py - ay;
    return ex * ex + ey * ey;
  }
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / lenSq));
  const projX = ax + t * dx;
  const projY = ay + t * dy;
  const ex = px - projX;
  const ey = py - projY;
  return ex * ex + ey * ey;
}

function drawSmoothStroke(
  ctx: CanvasRenderingContext2D,
  points: Point[],
  offsetX: number,
  offsetY: number,
  color: string,
  width: number
) {
  if (points.length === 0) return;

  ctx.save();
  ctx.fillStyle = color;
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.globalAlpha = 0.92;

  // Single tap / dot (e.g. periods and i-dots)
  if (points.length === 1) {
    ctx.beginPath();
    ctx.arc(points[0].x - offsetX, points[0].y - offsetY, width * 0.55, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    return;
  }

  ctx.beginPath();
  ctx.moveTo(points[0].x - offsetX, points[0].y - offsetY);

  if (points.length === 2) {
    ctx.lineTo(points[1].x - offsetX, points[1].y - offsetY);
  } else {
    for (let i = 1; i < points.length - 1; i++) {
      const midX = (points[i].x + points[i + 1].x) * 0.5 - offsetX;
      const midY = (points[i].y + points[i + 1].y) * 0.5 - offsetY;
      ctx.quadraticCurveTo(
        points[i].x - offsetX,
        points[i].y - offsetY,
        midX,
        midY
      );
    }
    const last = points[points.length - 1];
    ctx.lineTo(last.x - offsetX, last.y - offsetY);
  }

  ctx.stroke();
  ctx.restore();
}

export default function PencilCanvas() {
  const pathname = usePathname() || "/";
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const cursorRef = useRef<HTMLDivElement | null>(null);

  const strokesByPathRef = useRef<Map<string, Stroke[]>>(new Map());
  const activeStrokeRef = useRef<Stroke | null>(null);
  const emaPointRef = useRef<Point | null>(null);
  const trailRef = useRef<TrailPoint[]>([]);
  const nextIdRef = useRef(1);

  const modeRef = useRef<"idle" | "drawing" | "erasing">("idle");
  const rightDragMovedRef = useRef(false);
  const hoveringDraggableRef = useRef(false);
  const lastEraseDocRef = useRef<Point | null>(null);

  // Target pointer vs smoothly interpolated visual follower
  const targetPosRef = useRef<{ x: number; y: number; visible: boolean }>({
    x: -100,
    y: -100,
    visible: false,
  });
  const followerPosRef = useRef<{
    x: number;
    y: number;
    tilt: number;
    initialized: boolean;
  }>({
    x: -100,
    y: -100,
    tilt: 0,
    initialized: false,
  });

  const rafRef = useRef<number | null>(null);

  const [enabled, setEnabled] = useState(false);
  const [inkColor, setInkColor] = useState(INK_COLORS[0].value);
  const [cursorMode, setCursorMode] = useState<"idle" | "drawing" | "erasing">("idle");
  const [strokeCount, setStrokeCount] = useState(0);

  const inkColorRef = useRef(inkColor);
  const pathnameRef = useRef(pathname);
  const renderFrameRef = useRef<() => void>(() => {});

  useEffect(() => {
    inkColorRef.current = inkColor;
  }, [inkColor]);

  const getStrokes = useCallback((path: string) => {
    let list = strokesByPathRef.current.get(path);
    if (!list) {
      list = [];
      strokesByPathRef.current.set(path, list);
    }
    return list;
  }, []);

  const renderFrame = useCallback(() => {
    rafRef.current = null;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const width = window.innerWidth;
    const height = window.innerHeight;
    const targetW = Math.floor(width * dpr);
    const targetH = Math.floor(height * dpr);

    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const scrollX = window.scrollX;
    const scrollY = window.scrollY;
    const now = performance.now();

    // Update smooth follower position + subtle velocity tilt in sync with canvas frame
    const target = targetPosRef.current;
    const follower = followerPosRef.current;
    let followerMoving = false;

    if (target.visible) {
      if (!follower.initialized) {
        follower.x = target.x;
        follower.y = target.y;
        follower.tilt = 0;
        follower.initialized = true;
      } else {
        // Tight tracking while drawing/erasing, silky glide while hovering
        const ease = modeRef.current === "idle" ? 0.36 : 0.85;
        const dx = target.x - follower.x;
        const dy = target.y - follower.y;

        if (Math.abs(dx) > 0.15 || Math.abs(dy) > 0.15) {
          follower.x += dx * ease;
          follower.y += dy * ease;
          followerMoving = true;
        } else {
          follower.x = target.x;
          follower.y = target.y;
        }

        const targetTilt = Math.max(-14, Math.min(14, dx * 0.45));
        follower.tilt += (targetTilt - follower.tilt) * 0.25;
        if (Math.abs(follower.tilt) > 0.15) {
          followerMoving = true;
        }
      }
    }

    const hideFollower =
      !target.visible ||
      (modeRef.current === "idle" && hoveringDraggableRef.current);

    const cursorEl = cursorRef.current;
    if (cursorEl) {
      if (hideFollower) {
        cursorEl.style.opacity = "0";
      } else {
        cursorEl.style.opacity = "1";
        cursorEl.style.transform = `translate3d(${follower.x}px, ${follower.y}px, 0) rotate(${follower.tilt.toFixed(
          2
        )}deg)`;
      }
    }

    // Append lerped follower position to ephemeral trail during idle gliding
    const trail = trailRef.current;
    if (
      target.visible &&
      modeRef.current === "idle" &&
      !hoveringDraggableRef.current &&
      followerMoving
    ) {
      const docX = follower.x + scrollX;
      const docY = follower.y + scrollY;
      const last = trail[trail.length - 1];
      if (!last || (docX - last.x) ** 2 + (docY - last.y) ** 2 >= 4) {
        trail.push({ x: docX, y: docY, t: now });

        // Trim tail past max length
        let totalLen = 0;
        let cutIdx = 0;
        for (let i = trail.length - 1; i > 0; i--) {
          totalLen += Math.hypot(
            trail[i].x - trail[i - 1].x,
            trail[i].y - trail[i - 1].y
          );
          if (totalLen > MAX_TRAIL_LENGTH_PX) {
            cutIdx = i - 1;
            break;
          }
        }
        if (cutIdx > 0) {
          trail.splice(0, cutIdx);
        }
      }
    }

    // Expire trail points past TTL
    while (trail.length > 0 && now - trail[0].t > TRAIL_TTL_MS) {
      trail.shift();
    }

    // Render persistent Excalidraw-style strokes in viewport
    const strokes = getStrokes(pathnameRef.current);
    for (const stroke of strokes) {
      if (
        stroke.maxX < scrollX - 24 ||
        stroke.minX > scrollX + width + 24 ||
        stroke.maxY < scrollY - 24 ||
        stroke.minY > scrollY + height + 24
      ) {
        continue;
      }
      drawSmoothStroke(
        ctx,
        stroke.points,
        scrollX,
        scrollY,
        stroke.color,
        stroke.width
      );
    }

    // Render active stroke currently being written
    const active = activeStrokeRef.current;
    if (active) {
      drawSmoothStroke(
        ctx,
        active.points,
        scrollX,
        scrollY,
        active.color,
        active.width
      );
    }

    // Render silky quadratic-smoothed ephemeral follower stroke
    if (trail.length >= 3) {
      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.strokeStyle = inkColorRef.current;

      for (let i = 1; i < trail.length - 1; i++) {
        const prev = trail[i - 1];
        const curr = trail[i];
        const next = trail[i + 1];

        const startX = (prev.x + curr.x) * 0.5 - scrollX;
        const startY = (prev.y + curr.y) * 0.5 - scrollY;
        const endX = (curr.x + next.x) * 0.5 - scrollX;
        const endY = (curr.y + next.y) * 0.5 - scrollY;

        const ageRatio = 1 - (now - curr.t) / TRAIL_TTL_MS;
        const posRatio = i / (trail.length - 1);
        const alpha = Math.max(0, Math.min(1, ageRatio * posRatio)) * 0.52;

        if (alpha <= 0.01) continue;

        ctx.globalAlpha = alpha;
        ctx.lineWidth = 0.9 + posRatio * 1.9;
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.quadraticCurveTo(curr.x - scrollX, curr.y - scrollY, endX, endY);
        ctx.stroke();
      }

      ctx.restore();
    }

    // Render dashed eraser ring when right-click erasing
    if (modeRef.current === "erasing" && target.visible) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(follower.x, follower.y, ERASER_RADIUS_PX, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(244, 63, 94, 0.10)";
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 3]);
      ctx.strokeStyle = "rgba(225, 29, 72, 0.75)";
      ctx.stroke();
      ctx.restore();
    }

    if (trail.length > 0 || followerMoving || modeRef.current !== "idle") {
      rafRef.current = requestAnimationFrame(() => renderFrameRef.current());
    }
  }, [getStrokes]);

  useEffect(() => {
    renderFrameRef.current = renderFrame;
  }, [renderFrame]);

  const scheduleRender = useCallback(() => {
    if (rafRef.current === null) {
      rafRef.current = requestAnimationFrame(() => renderFrameRef.current());
    }
  }, []);

  useEffect(() => {
    pathnameRef.current = pathname;
    const count = getStrokes(pathname).length;
    const id = requestAnimationFrame(() => {
      setStrokeCount(count);
      scheduleRender();
    });
    return () => cancelAnimationFrame(id);
  }, [getStrokes, pathname, scheduleRender]);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine) and (min-width: 1024px)");
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.body.classList.remove("pencil-active", "pencil-drawing");
      return;
    }

    document.body.classList.add("pencil-active");

    const eraseAtPoint = (docX: number, docY: number) => {
      const strokes = getStrokes(pathnameRef.current);
      if (strokes.length === 0) return false;

      const rSq = ERASER_RADIUS_PX * ERASER_RADIUS_PX;
      let changed = false;
      const nextStrokes: Stroke[] = [];

      for (const stroke of strokes) {
        if (
          docX < stroke.minX - ERASER_RADIUS_PX ||
          docX > stroke.maxX + ERASER_RADIUS_PX ||
          docY < stroke.minY - ERASER_RADIUS_PX ||
          docY > stroke.maxY + ERASER_RADIUS_PX
        ) {
          nextStrokes.push(stroke);
          continue;
        }

        const pts = stroke.points;
        const survivingRuns: Point[][] = [];
        let currentRun: Point[] = [];

        for (let i = 0; i < pts.length; i++) {
          const p = pts[i];
          const pointInside =
            (p.x - docX) * (p.x - docX) + (p.y - docY) * (p.y - docY) <= rSq;

          const prev = i > 0 ? pts[i - 1] : null;
          const segInside =
            prev !== null &&
            distToSegmentSq(docX, docY, prev.x, prev.y, p.x, p.y) <= rSq;

          if (pointInside || segInside) {
            changed = true;
            if (currentRun.length >= 2) {
              survivingRuns.push(currentRun);
            }
            currentRun = [];
          } else {
            currentRun.push(p);
          }
        }

        if (currentRun.length >= 2) {
          survivingRuns.push(currentRun);
        }

        if (survivingRuns.length === 1 && survivingRuns[0].length === pts.length) {
          nextStrokes.push(stroke);
        } else {
          for (const run of survivingRuns) {
            const bounds = computeBounds(run);
            nextStrokes.push({
              id: nextIdRef.current++,
              color: stroke.color,
              width: stroke.width,
              points: run,
              ...bounds,
            });
          }
        }
      }

      if (changed) {
        strokesByPathRef.current.set(pathnameRef.current, nextStrokes);
        setStrokeCount(nextStrokes.length);
      }

      return changed;
    };

    const eraseAlongSegment = (from: Point | null, toX: number, toY: number) => {
      if (!from) return eraseAtPoint(toX, toY);

      const dist = Math.hypot(toX - from.x, toY - from.y);
      const step = ERASER_RADIUS_PX * 0.5;
      const steps = Math.max(1, Math.ceil(dist / step));
      let anyChanged = false;

      for (let s = 1; s <= steps; s++) {
        const t = s / steps;
        if (eraseAtPoint(from.x + (toX - from.x) * t, from.y + (toY - from.y) * t)) {
          anyChanged = true;
        }
      }
      return anyChanged;
    };

    const appendDrawSample = (rawDocX: number, rawDocY: number) => {
      const stroke = activeStrokeRef.current;
      if (!stroke) return;

      const prevEma = emaPointRef.current ?? { x: rawDocX, y: rawDocY };
      const sx = prevEma.x + (rawDocX - prevEma.x) * EMA_ALPHA;
      const sy = prevEma.y + (rawDocY - prevEma.y) * EMA_ALPHA;
      emaPointRef.current = { x: sx, y: sy };

      const pts = stroke.points;
      const last = pts[pts.length - 1];
      const dx = sx - last.x;
      const dy = sy - last.y;
      if (dx * dx + dy * dy >= 2.25) {
        pts.push({ x: sx, y: sy });
        if (sx < stroke.minX) stroke.minX = sx;
        if (sy < stroke.minY) stroke.minY = sy;
        if (sx > stroke.maxX) stroke.maxX = sx;
        if (sy > stroke.maxY) stroke.maxY = sy;
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;

      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(target?.closest(INTERACTIVE_SELECTOR));
      hoveringDraggableRef.current = Boolean(
        target?.closest('[data-draggable="true"]')
      );

      targetPosRef.current = { x: e.clientX, y: e.clientY, visible: true };
      const docX = e.clientX + window.scrollX;
      const docY = e.clientY + window.scrollY;

      // Right mouse button: erase
      if (e.button === 2) {
        rightDragMovedRef.current = false;
        lastEraseDocRef.current = { x: docX, y: docY };
        modeRef.current = "erasing";
        setCursorMode("erasing");
        if (eraseAtPoint(docX, docY)) {
          rightDragMovedRef.current = true;
        }
        scheduleRender();
        return;
      }

      // Left mouse button on non-interactive canvas surface: draw
      if (e.button === 0 && !isInteractive) {
        e.preventDefault();
        document.body.classList.add("pencil-drawing");
        modeRef.current = "drawing";
        setCursorMode("drawing");
        emaPointRef.current = { x: docX, y: docY };
        activeStrokeRef.current = {
          id: nextIdRef.current++,
          color: inkColorRef.current,
          width: 2.6,
          points: [{ x: docX, y: docY }],
          minX: docX,
          minY: docY,
          maxX: docX,
          maxY: docY,
        };
        scheduleRender();
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;

      const target = e.target as HTMLElement | null;
      hoveringDraggableRef.current = Boolean(
        target?.closest('[data-draggable="true"]')
      );

      const samples = e.getCoalescedEvents?.() ?? [e];
      const latest = samples[samples.length - 1] ?? e;

      targetPosRef.current = {
        x: latest.clientX,
        y: latest.clientY,
        visible: true,
      };

      if (modeRef.current === "drawing" && activeStrokeRef.current) {
        for (const sample of samples) {
          appendDrawSample(
            sample.clientX + window.scrollX,
            sample.clientY + window.scrollY
          );
        }
        scheduleRender();
        return;
      }

      if (modeRef.current === "erasing" || (latest.buttons & 2) === 2) {
        if (modeRef.current !== "erasing") {
          modeRef.current = "erasing";
          setCursorMode("erasing");
        }
        rightDragMovedRef.current = true;
        for (const sample of samples) {
          const docX = sample.clientX + window.scrollX;
          const docY = sample.clientY + window.scrollY;
          eraseAlongSegment(lastEraseDocRef.current, docX, docY);
          lastEraseDocRef.current = { x: docX, y: docY };
        }
        scheduleRender();
        return;
      }

      scheduleRender();
    };

    const finishInteraction = () => {
      document.body.classList.remove("pencil-drawing");
      emaPointRef.current = null;
      lastEraseDocRef.current = null;

      if (modeRef.current === "drawing" && activeStrokeRef.current) {
        const finished = activeStrokeRef.current;
        if (finished.points.length >= 1) {
          const list = getStrokes(pathnameRef.current);
          list.push(finished);
          setStrokeCount(list.length);
        }
        activeStrokeRef.current = null;
      }

      if (modeRef.current !== "idle") {
        modeRef.current = "idle";
        setCursorMode("idle");
        scheduleRender();
      }
    };

    const handleContextMenu = (e: MouseEvent) => {
      if (rightDragMovedRef.current || modeRef.current === "erasing") {
        e.preventDefault();
        rightDragMovedRef.current = false;
      }
    };

    const handleMouseLeave = () => {
      targetPosRef.current.visible = false;
      followerPosRef.current.initialized = false;
      finishInteraction();
      scheduleRender();
    };

    const handleScrollOrResize = () => {
      scheduleRender();
    };

    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerup", finishInteraction);
    window.addEventListener("pointercancel", finishInteraction);
    window.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("scroll", handleScrollOrResize, { passive: true });
    window.addEventListener("resize", handleScrollOrResize, { passive: true });

    return () => {
      document.body.classList.remove("pencil-active", "pencil-drawing");
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", finishInteraction);
      window.removeEventListener("pointercancel", finishInteraction);
      window.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("scroll", handleScrollOrResize);
      window.removeEventListener("resize", handleScrollOrResize);
    };
  }, [enabled, getStrokes, scheduleRender]);

  const handleClear = () => {
    strokesByPathRef.current.set(pathnameRef.current, []);
    setStrokeCount(0);
    scheduleRender();
  };

  if (!enabled) return null;

  return (
    <>
      {/* Full-viewport Excalidraw & Trail Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="fixed inset-0 w-full h-full pointer-events-none z-40"
      />

      {/* Custom SVG Pencil Mouse Follower (Tip anchored at exact 0,0 hotspot) */}
      <div
        ref={cursorRef}
        aria-hidden="true"
        style={{ opacity: 0 }}
        className="fixed top-0 left-0 origin-top-left pointer-events-none z-[70] will-change-transform transition-opacity duration-150"
      >
        {cursorMode === "erasing" ? (
          <div className="-translate-x-2 -translate-y-2 rotate-12 transition-transform duration-150 drop-shadow-sm">
            <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
              <rect
                x="6"
                y="4"
                width="16"
                height="22"
                rx="3"
                transform="rotate(35 14 15)"
                fill="#fda4af"
                stroke="#18181b"
                strokeWidth="1.75"
              />
              <path d="M11 19 L21 12" stroke="#18181b" strokeWidth="1.5" />
            </svg>
          </div>
        ) : (
          <div
            className={`origin-top-left transition-transform duration-150 drop-shadow-sm ${
              cursorMode === "drawing" ? "scale-95 -rotate-6" : "scale-100"
            }`}
          >
            <svg width="30" height="30" viewBox="0 0 32 32" fill="none">
              <polygon points="1,1 8,4 4,8" fill="#18181b" />
              <polygon
                points="4,8 8,4 11,7 7,11"
                fill="#f5d0a9"
                stroke="#18181b"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
              <polygon
                points="7,11 11,7 26,22 22,26"
                fill="#facc15"
                stroke="#18181b"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
              <polygon
                points="22,26 26,22 28,24 24,28"
                fill="#d6d3d1"
                stroke="#18181b"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
              <path
                d="M24 28 L28 24 L30 26 C31 27 31 29 29.5 30.5 C28 31.5 26 31 25 30 Z"
                fill="#fb7185"
                stroke="#18181b"
                strokeWidth="1.2"
              />
            </svg>
          </div>
        )}
      </div>

      {/* Subtle Floating Sketch Controls */}
      <div
        data-no-draw="true"
        className="fixed bottom-4 right-4 z-50 hidden lg:flex items-center gap-2.5 px-3 py-2 rounded-lg bg-surface/95 backdrop-blur-sm border border-[#dcd8d3] shadow-[0_3px_12px_rgba(24,24,27,0.08)]"
      >
        <div className="flex items-center gap-1.5 pr-2 border-r border-[#e0dddc] font-mono text-[10px] tracking-wider uppercase text-stone-500">
          <Pencil className="size-3 text-stone-700" aria-hidden="true" />
          <span>L-Draw</span>
          <span className="text-stone-300">/</span>
          <Eraser className="size-3 text-rose-500" aria-hidden="true" />
          <span>R-Erase</span>
        </div>

        <div
          className="flex items-center gap-1.5"
          role="group"
          aria-label="Pencil ink color"
        >
          {INK_COLORS.map((c) => {
            const active = inkColor === c.value;
            return (
              <button
                key={c.value}
                type="button"
                aria-label={`Use ${c.label} pencil`}
                aria-pressed={active}
                onClick={() => setInkColor(c.value)}
                style={{ backgroundColor: c.value }}
                className={`size-4 rounded-full cursor-pointer transition-transform ${
                  active
                    ? "ring-2 ring-offset-2 ring-stone-900 scale-110"
                    : "opacity-75 hover:opacity-100"
                }`}
              />
            );
          })}
        </div>

        {strokeCount > 0 && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Clear drawings"
            className="ml-1 pl-2 border-l border-[#e0dddc] inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-stone-600 hover:text-rose-600 cursor-pointer transition-colors"
          >
            <Trash2 className="size-3" aria-hidden="true" />
            <span>Clear ({strokeCount})</span>
          </button>
        )}
      </div>
    </>
  );
}
