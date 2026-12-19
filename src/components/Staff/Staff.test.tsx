import { render } from '@testing-library/react';
import { Staff, staffHeight } from './Staff';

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

it('réserve la place des lignes supplémentaires de la plage demandée', () => {
  const small = staffHeight('grand');
  const big = staffHeight('grand', { low: 21, high: 108 });
  expect(big).toBeGreaterThan(small);
  // Do7 en clé de sol : pas 26, soit 18 pas au-dessus de la 5e ligne
  expect(big - small).toBeGreaterThanOrEqual((26 - 8 - 13) * 6);
});

it('dessine l’armure : Fa♯ puis Do♯ (le Fa♯ en haut, sur la 5e ligne) ; deux bémols ; une armure par portée en grand système', () => {
  const dieses = render(<Staff layout="sol" width={600} notes={[]} armure={2} />).container.querySelectorAll('text.armure');
  expect(dieses).toHaveLength(2);
  expect(Number(dieses[0].getAttribute('y'))).toBeLessThan(Number(dieses[1].getAttribute('y')));
  expect(Number(dieses[1].getAttribute('x'))).toBeGreaterThan(Number(dieses[0].getAttribute('x')));
  expect(render(<Staff layout="sol" width={600} notes={[]} armure={-2} />).container.querySelectorAll('text.armure')).toHaveLength(2);
  expect(render(<Staff layout="grand" width={600} notes={[]} armure={1} />).container.querySelectorAll('text.armure')).toHaveLength(2);
});

it('note active : une bande verticale derrière elle (une seule par accord) ; nom des notes sous la portée', () => {
  const { container } = render(<Staff layout="sol" width={600} notes={[
    { id: 'a', pitch: { letter: 0, alter: 0, octave: 3 }, x: 100, state: 'ok', nom: 'Do' },
    { id: 'b', pitch: { letter: 2, alter: 0, octave: 3 }, x: 200, state: 'target', nom: 'Mi' },
    { id: 'c', pitch: { letter: 4, alter: 0, octave: 3 }, x: 200, state: 'target' },
  ]} />);
  const bandes = container.querySelectorAll('rect.bande-active');
  expect(bandes).toHaveLength(1);
  expect(Number(bandes[0].getAttribute('x'))).toBeLessThan(200);
  expect([...container.querySelectorAll('.note-nom')].map((t) => t.textContent)).toEqual(['Do', 'Mi']);
});
