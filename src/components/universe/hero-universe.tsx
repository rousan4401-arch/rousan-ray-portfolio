import { Component, Suspense, lazy, useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import {
  DRAG_SPIN_PER_PX,
  DRAG_TILT_PER_PX,
  createUniverseControls,
  type UniverseQuality,
} from "./universe-controls";

// three.js is browser-only and large: it loads after the page is interactive.
const UniverseScene = lazy(() => import("./universe-scene"));

type Mode = "static" | "webgl";

/** True when this device can draw the scene on real graphics hardware. */
function canRenderWebGL(): boolean {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  if (connection?.saveData) return false;
  try {
    const canvas = document.createElement("canvas");
    const options = { failIfMajorPerformanceCaveat: true };
    const gl =
      (canvas.getContext("webgl2", options) as WebGLRenderingContext | null) ??
      (canvas.getContext("webgl", options) as WebGLRenderingContext | null);
    if (!gl) return false;
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}

class SceneBoundary extends Component<{ onError: () => void; children: ReactNode }, { failed: boolean }> {
  override state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  override componentDidCatch() {
    this.props.onError();
  }
  override render() {
    return this.state.failed ? null : this.props.children;
  }
}

/**
 * The hero's Digital Universe backdrop: a 3D planet and starfield where the
 * device supports it, and a still CSS planet everywhere else.
 * Its parent section receives the drag gestures, since page content sits on top.
 * `?universe=3d` or `?universe=static` in the address forces one version.
 */
export function HeroUniverse() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [controls] = useState(createUniverseControls);
  const [mode, setMode] = useState<Mode>("static");
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(true);
  const [motion, setMotion] = useState(true);
  const [quality, setQuality] = useState<UniverseQuality>("high");

  useEffect(() => {
    const forced = new URLSearchParams(window.location.search).get("universe");
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    setQuality(coarse || window.innerWidth < 768 ? "low" : "high");
    setMotion(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    if (forced === "static") return;
    if (forced === "3d" || canRenderWebGL()) setMode("webgl");
  }, []);

  // Stop drawing while the hero is scrolled away.
  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver((entries) => {
      setActive(entries.some((entry) => entry.isIntersecting));
    });
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const section = rootRef.current?.parentElement;
    if (mode !== "webgl" || !ready || !section) return;

    let lastX = 0;
    let lastY = 0;
    let pointerId: number | null = null;

    const onWindowMove = (event: PointerEvent) => {
      if (event.pointerType === "mouse") {
        controls.pointerX = (event.clientX / window.innerWidth) * 2 - 1;
        controls.pointerY = -((event.clientY / window.innerHeight) * 2 - 1);
      }
      if (event.pointerId !== pointerId) return;
      controls.dragX += (event.clientX - lastX) * DRAG_SPIN_PER_PX;
      controls.dragY += (event.clientY - lastY) * DRAG_TILT_PER_PX;
      lastX = event.clientX;
      lastY = event.clientY;
    };
    const endDrag = (event: PointerEvent) => {
      if (event.pointerId !== pointerId) return;
      pointerId = null;
      controls.dragging = false;
      delete section.dataset["dragging"];
    };
    const onDown = (event: PointerEvent) => {
      if (event.button !== 0 || pointerId !== null) return;
      if (event.target instanceof Element && event.target.closest("a, button, input, textarea")) {
        return;
      }
      pointerId = event.pointerId;
      lastX = event.clientX;
      lastY = event.clientY;
      controls.dragging = true;
      section.dataset["dragging"] = "true";
    };
    // A drag should spin the planet, not select text or pick up the photo.
    const blockNative = (event: Event) => {
      if (event.type === "dragstart" || controls.dragging) event.preventDefault();
    };

    section.dataset["universe"] = "interactive";
    section.addEventListener("pointerdown", onDown);
    section.addEventListener("selectstart", blockNative);
    section.addEventListener("dragstart", blockNative);
    window.addEventListener("pointermove", onWindowMove, { passive: true });
    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);
    return () => {
      controls.dragging = false;
      delete section.dataset["universe"];
      delete section.dataset["dragging"];
      section.removeEventListener("pointerdown", onDown);
      section.removeEventListener("selectstart", blockNative);
      section.removeEventListener("dragstart", blockNative);
      window.removeEventListener("pointermove", onWindowMove);
      window.removeEventListener("pointerup", endDrag);
      window.removeEventListener("pointercancel", endDrag);
    };
  }, [controls, mode, ready]);

  const fallBack = () => {
    setReady(false);
    setMode("static");
  };

  return (
    <div
      ref={rootRef}
      aria-hidden
      data-universe-mode={mode}
      data-scene-ready={ready ? "true" : undefined}
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div
        className={cn(
          "absolute inset-0 grid place-items-center transition-opacity duration-1000",
          ready && "opacity-0",
        )}
      >
        <div className="planet-static" />
      </div>

      {mode === "webgl" && (
        <div
          className={cn(
            "absolute inset-0 transition-opacity duration-1000",
            ready ? "opacity-100" : "opacity-0",
          )}
        >
          <SceneBoundary onError={fallBack}>
            <Suspense fallback={null}>
              <UniverseScene
                controls={controls}
                quality={quality}
                motion={motion}
                active={active}
                onReady={() => setReady(true)}
                onContextLost={fallBack}
              />
            </Suspense>
          </SceneBoundary>
        </div>
      )}

      {ready && (
        <p className="absolute right-5 bottom-6 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground sm:right-8">
          Drag to rotate the planet
        </p>
      )}
    </div>
  );
}
