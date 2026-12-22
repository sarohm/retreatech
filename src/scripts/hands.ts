// Hands in front of the camera, shared by the arts: a pinch of thumb and index finger is "down",
// and a pinch of thumb and middle finger is "down, and out of the rule".
// tasks-vision is pinned to 0.10.14 on purpose: later versions send usage metrics to Google.
import type { HandLandmarker } from '@mediapipe/tasks-vision';
import wasmLoader from '../../node_modules/@mediapipe/tasks-vision/wasm/vision_wasm_internal.js?url';
import wasmBinary from '../../node_modules/@mediapipe/tasks-vision/wasm/vision_wasm_internal.wasm?url';
import { $, U } from './entity';

const MODEL = 'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task';
type P = { x: number; y: number };
type Options = {
  video: HTMLVideoElement; stage: HTMLElement; count?: number; before?: () => void;
  move: (i: number, x: number, y: number, down: boolean, out: boolean) => void; lost: (i: number) => void;
};
const dist = (a: P, b: P, r: number) => Math.hypot((a.x - b.x) * r, a.y - b.y);

/** Wires the camera button and returns `track`, to be called on every frame. */
export function watchHands({ video, stage, count = 2, before, move, lost }: Options) {
  let cam: MediaStream | null = null; let landmarker: HandLandmarker | null = null; let lastFrame = -1;
  const seenAt: number[] = []; const was: ({ down: boolean; out: boolean } | null)[] = []; const ids = [0, 1].slice(0, count);
  const drop = (i: number) => { if (was[i]) { was[i] = null; lost(i); } };
  const b = $<HTMLButtonElement>('ss-cam'); const status = $('ss-status');
  b.onclick = async () => {
    if (cam) { cam.getTracks().forEach((x) => x.stop()); cam = null; video.hidden = true; video.srcObject = null; ids.forEach(drop); b.textContent = U.camOn; status.textContent = ''; return; }
    before?.(); b.disabled = true; status.textContent = U.camLoad;
    try { cam = await navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 480, facingMode: 'user' } }); }
    catch { status.textContent = U.camNo; b.disabled = false; return; }
    video.srcObject = cam; video.hidden = false; await video.play().catch(() => {});
    try {
      if (!landmarker) {
        const { HandLandmarker } = await import('@mediapipe/tasks-vision');
        landmarker = await HandLandmarker.createFromOptions({ wasmLoaderPath: wasmLoader, wasmBinaryPath: wasmBinary }, { baseOptions: { modelAssetPath: MODEL, delegate: 'GPU' }, runningMode: 'VIDEO', numHands: count });
      }
      status.textContent = U.camReady;
    } catch (err) { console.error(err); status.textContent = U.modelNo; }
    b.textContent = U.camOff; b.disabled = false;
  };
  function look(lm: HandLandmarker) {
    const seen = lm.detectForVideo(video, performance.now()).landmarks; const r = video.videoWidth / video.videoHeight;
    // The picture is cropped to the stage (object-fit: cover), so map the hand the same way.
    const sr = stage.clientWidth / stage.clientHeight; const kx = r > sr ? r / sr : 1; const ky = r > sr ? 1 : sr / r;
    const order = seen.map((h) => ({ h, x: 0.5 + (0.5 - h[8].x) * kx })).sort((a, z) => z.x - a.x);
    ids.forEach((i) => {
      const o = order[i]; if (!o) { if (performance.now() - (seenAt[i] ?? 0) > 200) drop(i); return; } // forgive a dropped frame
      seenAt[i] = performance.now();
      const h = o.h; const palm = dist(h[0], h[9], r) || 1; const lim = was[i]?.down ? 0.44 : 0.3; // open hand ≈ 1.3, near but apart ≈ 0.38, touching ≈ 0.13
      const idx = dist(h[4], h[8], r) / palm, mid = dist(h[4], h[12], r) / palm; const down = Math.min(idx, mid) < lim;
      const out = down && (was[i]?.down ? was[i]!.out : mid < idx); const c = (v: number) => Math.max(0, Math.min(0.999, v));
      was[i] = { down, out };
      move(i, c(0.5 + (0.5 - (h[4].x + h[8].x) / 2) * kx), c(0.5 + ((h[4].y + h[8].y) / 2 - 0.5) * ky), down, out);
    });
  }
  return {
    track() {
      if (!cam || !landmarker || video.readyState < 2 || video.currentTime === lastFrame) return; lastFrame = video.currentTime;
      try { look(landmarker); } catch (e) { console.error(e); landmarker = null; status.textContent = U.modelNo; }
    },
  };
}
