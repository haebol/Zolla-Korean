let bgmCtx: AudioContext | null = null;
let bgmTimer: number | null = null;
let bgmMasterGain: GainNode | null = null;

const BPM = 148;
const STEP_SEC = 60 / BPM / 4; // 16분음표 1칸 ≈ 0.101초 (총 64칸 ≈ 6.5초 루프)

const LEAD_SEQ = [
  76, 0, 76, 0, 79, 0, 84, 0, 79, 0, 76, 0, 72, 74, 76, 0,
  77, 0, 81, 0, 79, 0, 76, 0, 74, 0, 76, 79, 76, 0, 72, 0,
  74, 0, 77, 0, 81, 0, 79, 0, 77, 0, 76, 0, 74, 76, 79, 0,
  83, 0, 79, 0, 81, 0, 83, 0, 84, 0, 0, 79, 72, 0, 79, 0,
];

const BASS_SEQ = [
  48, 0, 55, 0, 52, 0, 55, 0, 48, 0, 55, 0, 52, 0, 55, 0,
  53, 0, 60, 0, 57, 0, 53, 0, 48, 0, 55, 0, 52, 0, 48, 0,
  50, 0, 57, 0, 53, 0, 50, 0, 55, 0, 62, 0, 59, 0, 55, 0,
  55, 0, 59, 0, 62, 0, 55, 0, 48, 0, 55, 0, 48, 0, 0, 0,
];

const midiToHz = (m: number) => 440 * Math.pow(2, (m - 69) / 12);

function playTone(
  ctx: AudioContext,
  dest: AudioNode,
  midi: number,
  time: number,
  dur: number,
  type: OscillatorType,
  gainVal: number
) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(midiToHz(midi), time);

  gain.gain.setValueAtTime(0.0001, time);
  gain.gain.linearRampToValueAtTime(gainVal, time + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + dur);

  osc.connect(gain);
  gain.connect(dest);
  osc.start(time);
  osc.stop(time + dur + 0.01);
}

function playChipHat(ctx: AudioContext, dest: AudioNode, time: number, accent: boolean) {
  const len = Math.floor(ctx.sampleRate * (accent ? 0.055 : 0.025));
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;

  const src = ctx.createBufferSource();
  src.buffer = buf;

  const filter = ctx.createBiquadFilter();
  filter.type = 'highpass';
  filter.frequency.setValueAtTime(accent ? 2800 : 5200, time);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(accent ? 0.08 : 0.035, time);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + (accent ? 0.055 : 0.025));

  src.connect(filter);
  filter.connect(gain);
  gain.connect(dest);
  src.start(time);
}

export function startMathMarioBgm(volume = 0.22): void {
  stopMathMarioBgm();
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  const ctx = new AudioCtx();
  if (ctx.state === 'suspended') void ctx.resume();

  const master = ctx.createGain();
  master.gain.value = volume;
  master.connect(ctx.destination);

  bgmCtx = ctx;
  bgmMasterGain = master;

  let step = 0;
  let nextTime = ctx.currentTime + 0.05;

  const tick = () => {
    if (!bgmCtx || !bgmMasterGain) return;
    while (nextTime < bgmCtx.currentTime + 0.15) {
      const idx = step % LEAD_SEQ.length;
      const lead = LEAD_SEQ[idx];
      const bass = BASS_SEQ[idx];

      if (lead > 0) {
        playTone(bgmCtx, bgmMasterGain, lead, nextTime, STEP_SEC * 1.4, 'square', 0.22);
      }
      if (bass > 0) {
        playTone(bgmCtx, bgmMasterGain, bass, nextTime, STEP_SEC * 1.6, 'triangle', 0.34);
      }
      if (idx % 8 === 4) {
        playChipHat(bgmCtx, bgmMasterGain, nextTime, true);
      } else if (idx % 4 === 2) {
        playChipHat(bgmCtx, bgmMasterGain, nextTime, false);
      }

      nextTime += STEP_SEC;
      step += 1;
    }
  };

  tick();
  bgmTimer = window.setInterval(tick, 45);
}

export function stopMathMarioBgm(): void {
  if (bgmTimer !== null) {
    window.clearInterval(bgmTimer);
    bgmTimer = null;
  }
  if (bgmCtx) {
    void bgmCtx.close();
    bgmCtx = null;
    bgmMasterGain = null;
  }
}
