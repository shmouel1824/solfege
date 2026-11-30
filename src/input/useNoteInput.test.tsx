import { render, fireEvent, act } from '@testing-library/react';
import { useNoteInput } from './useNoteInput';

function Probe(props: { onNoteOn: (m: number) => void; enabled?: boolean; onStatus?: (s: string) => void }) {
  const { midiStatus, baseOctave } = useNoteInput({ onNoteOn: props.onNoteOn, enabled: props.enabled ?? true });
  props.onStatus?.(midiStatus);
  return <div data-testid="oct">{baseOctave}</div>;
}

it('joue une note au clavier', () => {
  const on = vi.fn();
  render(<Probe onNoteOn={on} />);
  fireEvent.keyDown(window, { code: 'KeyA' });
  expect(on).toHaveBeenCalledWith(60, expect.any(Number));
});
it('ignore la répétition automatique', () => {
  const on = vi.fn();
  render(<Probe onNoteOn={on} />);
  fireEvent.keyDown(window, { code: 'KeyA', repeat: true });
  expect(on).not.toHaveBeenCalled();
});
it('une touche maintenue ne compte qu’une fois', () => {
  const on = vi.fn();
  render(<Probe onNoteOn={on} />);
  fireEvent.keyDown(window, { code: 'KeyA' });
  fireEvent.keyDown(window, { code: 'KeyA' });
  expect(on).toHaveBeenCalledTimes(1);
  fireEvent.keyUp(window, { code: 'KeyA' });
  fireEvent.keyDown(window, { code: 'KeyA' });
  expect(on).toHaveBeenCalledTimes(2);
});
it('les flèches changent l’octave de base', () => {
  const on = vi.fn();
  const { getByTestId } = render(<Probe onNoteOn={on} />);
  fireEvent.keyDown(window, { code: 'ArrowRight' });
  expect(getByTestId('oct').textContent).toBe('4');
  fireEvent.keyDown(window, { code: 'KeyA' });
  expect(on).toHaveBeenCalledWith(72, expect.any(Number));
});
it('désactivé : aucune note', () => {
  const on = vi.fn();
  render(<Probe onNoteOn={on} enabled={false} />);
  fireEvent.keyDown(window, { code: 'KeyA' });
  expect(on).not.toHaveBeenCalled();
});
it('MIDI non pris en charge', async () => {
  let status = '';
  await act(async () => { render(<Probe onNoteOn={() => {}} onStatus={(s) => (status = s)} />); });
  expect(status).toBe('unsupported');
});

function Follow({ onNoteOn, octave }: { onNoteOn: (m: number) => void; octave: number }) {
  const { baseOctave } = useNoteInput({ onNoteOn, enabled: true, followOctave: octave });
  return <div data-testid="oct">{baseOctave}</div>;
}
it('suit l’octave du piano affiché', () => {
  const on = vi.fn();
  const { rerender, getByTestId } = render(<Follow onNoteOn={on} octave={1} />);
  fireEvent.keyDown(window, { code: 'KeyA' });
  expect(on).toHaveBeenLastCalledWith(36, expect.any(Number)); // Do1
  rerender(<Follow onNoteOn={on} octave={4} />);
  expect(getByTestId('oct').textContent).toBe('4');
});
