"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { DeviceScene } from "@/scene3d/device-scene";
import { showcase } from "@/lib/work";

let webgl: boolean | undefined;
/** Can this browser draw with WebGL 2 at all? Asked once with a throw-away canvas, which is let go of at once. */
function webglOk(): boolean {
  if (webgl !== undefined) return webgl;
  try {
    const c = document.createElement("canvas");
    const ctx = c.getContext("webgl2");
    webgl = !!ctx;
    ctx?.getExtension("WEBGL_lose_context")?.loseContext();
  } catch {
    webgl = false;
  }
  return webgl;
}

/** Should this visitor get the live scene? Not under reduced motion, Save-Data or a slow connection, and not on a weak device. */
function wanted(): boolean {
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean; effectiveType?: string } };
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if (nav.connection?.saveData || /(^|-)2g$/.test(nav.connection?.effectiveType ?? "")) return false;
  if ((nav.deviceMemory ?? 8) <= 2 || (nav.hardwareConcurrency ?? 8) < 4) return false;
  return webglOk();
}

/**
 * A laptop, a tablet and a phone on a glossy studio floor, their screens showing real project screenshots that change every
 * few seconds. The page always has the poster (a render of the same scene, so there is nothing to wait for and nothing
 * shifts); where the device can cope, the live scene (plain WebGL, loaded only when the hero is about to be seen) fades in
 * over it, drifts slowly and follows the pointer. `focus` turns the camera to one device (0 laptop, 1 tablet, 2 phone, -1 all).
 */
export function DeviceShowcase({ label, focus = -1, priority = false, still, className = "" }: { label: string; focus?: number; priority?: boolean; still?: number; className?: string }) {
  const host = useRef<HTMLDivElement>(null);
  const engine = useRef<DeviceScene | null>(null);
  const focusNow = useRef(focus);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const el = host.current;
    if (!el || (still === undefined && !wanted())) return;
    let off = false;
    let cleanup: (() => void) | undefined;
    const start = async () => {
      const { createDeviceScene } = await import("@/scene3d/device-scene");
      if (off) return;
      // a canvas of its own for each run, so a strict-mode remount never meets a context that was already given up
      const canvas = document.createElement("canvas");
      canvas.className = "scene-gl";
      canvas.setAttribute("aria-hidden", "true");
      el.appendChild(canvas);
      const scene = createDeviceScene(canvas, { ...showcase, still, onReady: () => !off && setLive(true) });
      if (!scene) {
        canvas.remove();
        return;
      }
      engine.current = scene;
      scene.setFocus(focusNow.current);
      const watch = new IntersectionObserver(([e]) => scene.setVisible(e.isIntersecting));
      watch.observe(el);
      const fine = window.matchMedia("(pointer: fine)");
      const onMove = (e: PointerEvent) => fine.matches && scene.setPointer((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1);
      window.addEventListener("pointermove", onMove, { passive: true });
      cleanup = () => {
        watch.disconnect();
        window.removeEventListener("pointermove", onMove);
        scene.destroy();
        engine.current = null;
        canvas.remove();
      };
    };
    // build it when it is about to be seen, not before
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        void start();
      },
      { rootMargin: "300px" },
    );
    io.observe(el);
    return () => {
      off = true;
      io.disconnect();
      cleanup?.();
    };
  }, [still]);

  useEffect(() => {
    focusNow.current = focus;
    engine.current?.setFocus(focus);
  }, [focus]);

  return (
    <div ref={host} className={`scene${live ? " is-ready" : ""}${className ? ` ${className}` : ""}`} role="img" aria-label={label}>
      <div className="scene-poster">
        <Image src="/devices-poster.webp" alt="" fill sizes="(min-width: 62rem) 56vw, 100vw" priority={priority} />
      </div>
    </div>
  );
}
