import { createSignal, onMount, onCleanup } from "solid-js";

type Model = {
  tap?: (x: number, y: number) => void;
  turn(angle: number): void;
  dispose(): void;
};
export default function CactusViewer(props: {
  class: string;
  poster: string;
  hint?: string;
  alt: string;
  load: () => Promise<(canvas: HTMLCanvasElement) => Model>;
}) {
  let canvas!: HTMLCanvasElement;
  let model: Model | undefined;
  const [ready, setReady] = createSignal(false);
  let angle = 0,
    start = 0,
    startY = 0,
    dragging = false,
    pointer: number | undefined,
    frame = 0;
  function rotate(next: number) {
    angle = next;
    if (!frame)
      frame = requestAnimationFrame(() => {
        frame = 0;
        model?.turn(angle);
      });
  }
  onMount(() => {
    let closed = false;
    const lost = () => setReady(false);
    const restored = () => {
      rotate(angle);
      setReady(true);
    };
    canvas.addEventListener("webglcontextlost", lost);
    canvas.addEventListener("webglcontextrestored", restored);
    void props
      .load()
      .then((mountCactus) => {
        if (closed) return;
        model = mountCactus(canvas);
        setReady(true);
      })
      .catch((error) => {
        console.error(error);
        setReady(false);
      });
    onCleanup(() => {
      closed = true;
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", restored);
      cancelAnimationFrame(frame);
      model?.dispose();
    });
  });
  return (
    <figure class={props.class} classList={{ live: ready() }}>
      <img src={props.poster} alt={props.alt} fetchpriority="high" />
      <canvas
        ref={canvas}
        aria-hidden="true"
        onPointerDown={(e) => {
          if (!e.isPrimary) return;
          canvas.setPointerCapture(e.pointerId);
          pointer = e.pointerId;
          start = e.clientX;
          startY = e.clientY;
          dragging = false;
        }}
        onPointerUp={(e) => {
          if (
            e.pointerId !== pointer ||
            dragging ||
            Math.hypot(e.clientX - start, e.clientY - startY) > 6
          )
            return;
          const rect = canvas.getBoundingClientRect();
          model?.tap?.(
            (e.clientX - rect.left) / rect.width,
            (e.clientY - rect.top) / rect.height,
          );
        }}
        onPointerMove={(e) => {
          if (e.pointerId !== pointer) return;
          if (!dragging && Math.abs(e.clientX - start) < 6) return;
          dragging = true;
          rotate(angle + ((e.clientX - start) * 5) / canvas.clientWidth);
          start = e.clientX;
        }}
        onLostPointerCapture={() => (pointer = undefined)}
      />
      <figcaption>
        <button
          disabled={!ready()}
          aria-label="Rotate cactus left"
          onClick={() => rotate(angle - Math.PI / 8)}
        >
          ←
        </button>
        <span>{props.hint ?? "Drag to rotate"}</span>
        <button
          disabled={!ready()}
          aria-label="Rotate cactus right"
          onClick={() => rotate(angle + Math.PI / 8)}
        >
          →
        </button>
      </figcaption>
    </figure>
  );
}
