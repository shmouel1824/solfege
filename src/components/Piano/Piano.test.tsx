import { render, fireEvent } from '@testing-library/react';
import { Piano } from './Piano';

const key = (c: HTMLElement, m: number) => c.querySelector(`[data-midi="${m}"]`)!;

it('appelle onNoteOn au toucher', () => {
  const on = vi.fn();
  const { container } = render(<Piano low={60} high={71} onNoteOn={on} />);
  fireEvent.pointerDown(key(container, 60), { pointerId: 1 });
  expect(on).toHaveBeenCalledWith(60);
});
it('appelle onNoteOff au relâchement', () => {
  const off = vi.fn();
  const { container } = render(<Piano low={60} high={71} onNoteOn={() => {}} onNoteOff={off} />);
  fireEvent.pointerDown(key(container, 62), { pointerId: 1 });
  fireEvent.pointerUp(key(container, 62), { pointerId: 1 });
  expect(off).toHaveBeenCalledWith(62);
});
it('applique les marques', () => {
  const { container } = render(<Piano low={60} high={71} onNoteOn={() => {}} marks={new Map([[60, 'ok']])} />);
  expect(key(container, 60).getAttribute('class')).toContain('key--ok');
});
it('affiche les noms français', () => {
  const { container } = render(<Piano low={60} high={71} onNoteOn={() => {}} showLabels />);
  expect(container.textContent).toContain('Do3');
});
it('boutons d’octave', () => {
  const shift = vi.fn();
  const { getByRole } = render(<Piano low={60} high={71} onNoteOn={() => {}} onShift={shift} />);
  fireEvent.click(getByRole('button', { name: /octave supérieure/i }));
  expect(shift).toHaveBeenCalledWith(1);
});

it('est mémoïsé pour ne pas être redessiné à chaque image', () => {
  expect((Piano as unknown as { $$typeof: symbol }).$$typeof).toBe(Symbol.for('react.memo'));
});
