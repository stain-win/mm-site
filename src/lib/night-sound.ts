/** Wind and crickets, made in the browser so there is no audio file to load. */
export function nightSound() {
  const ctx = new AudioContext();
  const out = ctx.createGain();
  out.gain.value = 0;
  out.connect(ctx.destination);

  // Wind: looped noise through a filter that drifts slowly.
  const noise = ctx.createBuffer(1, ctx.sampleRate * 6, ctx.sampleRate);
  const data = noise.getChannelData(0);
  let brown = 0;
  for (let i = 0; i < data.length; i++) {
    brown = (brown + 0.02 * (Math.random() * 2 - 1)) / 1.02;
    data[i] = brown * 3.5;
  }
  // Blend the end into the start so the loop has no click.
  const seam = ctx.sampleRate / 2;
  for (let i = 0; i < seam; i++) {
    const j = data.length - seam + i;
    data[j] = data[j]! * (1 - i / seam) + data[0]! * (i / seam);
  }
  const wind = new AudioBufferSourceNode(ctx, { buffer: noise, loop: true });
  const filter = new BiquadFilterNode(ctx, { type: "lowpass", frequency: 420 });
  const gust = new OscillatorNode(ctx, { frequency: 0.07 });
  const gustDepth = new GainNode(ctx, { gain: 220 });
  gust.connect(gustDepth).connect(filter.frequency);
  wind.connect(filter).connect(new GainNode(ctx, { gain: 0.5 })).connect(out);
  wind.start();
  gust.start();

  // Crickets: short bursts of a high tone, scheduled a little ahead.
  const crickets = [
    { pitch: 4300, pan: -0.6, level: 0.018, next: 0.4 },
    { pitch: 4750, pan: 0.7, level: 0.012, next: 1.1 },
  ].map((c) => {
    const tone = new OscillatorNode(ctx, { frequency: c.pitch });
    const gate = new GainNode(ctx, { gain: 0 });
    tone.connect(gate).connect(new StereoPannerNode(ctx, { pan: c.pan })).connect(out);
    tone.start();
    return { ...c, gate: gate.gain };
  });
  const schedule = () => {
    for (const c of crickets) {
      c.next = Math.max(c.next, ctx.currentTime + 0.05);
      while (c.next < ctx.currentTime + 2.5) {
        for (let pulse = 0; pulse < 3; pulse++) {
          const at = c.next + pulse * 0.055;
          c.gate.setValueAtTime(0, at);
          c.gate.linearRampToValueAtTime(c.level, at + 0.012);
          c.gate.linearRampToValueAtTime(0, at + 0.04);
        }
        c.next += 0.7 + Math.random() * 0.9;
      }
    }
  };
  schedule();
  const timer = setInterval(schedule, 1000);
  out.gain.setTargetAtTime(0.7, ctx.currentTime, 0.8);

  const visibility = () =>
    void (document.hidden ? ctx.suspend() : ctx.resume());
  document.addEventListener("visibilitychange", visibility);
  return () => {
    clearInterval(timer);
    document.removeEventListener("visibilitychange", visibility);
    out.gain.setTargetAtTime(0, ctx.currentTime, 0.12);
    setTimeout(() => void ctx.close(), 600);
  };
}
