import { render } from '@testing-library/react';
import { Staff } from './Staff';

it('dessine deux portées en grand système', () => {
  const { container } = render(<Staff layout="grand" notes={[]} width={600} />);
  expect(container.querySelectorAll('line.staff-line')).toHaveLength(10);
});
it('affiche le glyphe dièse pour Ré♯', () => {
  const { container } = render(<Staff layout="sol" width={600}
    notes={[{ id: 'a', pitch: { letter: 1, alter: 1, octave: 3 }, x: 200, state: 'target' }]} />);
  expect(container.textContent).toContain('');
});
it('ne dessine pas une note cachée', () => {
  const { container } = render(<Staff layout="sol" width={600}
    notes={[{ id: 'a', pitch: { letter: 1, alter: 0, octave: 3 }, x: 200, state: 'hidden' }]} />);
  expect(container.querySelectorAll('.note')).toHaveLength(0);
});
