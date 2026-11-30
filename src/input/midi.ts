export type MidiEvent = { type: 'on' | 'off'; note: number; velocity: number };

export function parseMidiMessage(data: Uint8Array): MidiEvent | null {
  if (data.length < 3) return null;
  const cmd = data[0] & 0xf0;
  const note = data[1];
  const velocity = data[2];
  if (cmd === 0x90) return velocity === 0 ? { type: 'off', note, velocity: 0 } : { type: 'on', note, velocity };
  if (cmd === 0x80) return { type: 'off', note, velocity };
  return null;
}

type MidiStatus = 'ok' | 'unsupported' | 'denied';

/** Écoute toutes les entrées MIDI, y compris celles branchées après coup. Renvoie une fonction d'arrêt via `stop`. */
export async function requestMidi(onEvent: (e: MidiEvent) => void): Promise<{ status: MidiStatus; stop: () => void }> {
  const nav = navigator as Navigator & { requestMIDIAccess?: () => Promise<MIDIAccess> };
  if (typeof nav.requestMIDIAccess !== 'function') return { status: 'unsupported', stop: () => {} };
  let access: MIDIAccess;
  try {
    access = await nav.requestMIDIAccess();
  } catch {
    return { status: 'denied', stop: () => {} };
  }
  const handler = (ev: Event) => {
    const data = (ev as MIDIMessageEvent).data;
    const e = data ? parseMidiMessage(data) : null;
    if (e) onEvent(e);
  };
  const attach = () => access.inputs.forEach((input) => { input.onmidimessage = handler; });
  attach();
  access.onstatechange = attach;
  return {
    status: 'ok',
    stop: () => {
      access.onstatechange = null;
      access.inputs.forEach((input) => { input.onmidimessage = null; });
    },
  };
}
