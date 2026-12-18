import { fireEvent, render, screen } from '@testing-library/react';
import { ASTUCES, astuceDuJour, astucesDe } from '../aide/astuces';
import { AstuceDuJour, Conseils, PremiereVisite } from './Astuces';

it('astuces : titres uniques, chaque sujet en a, une par jour et la même toute la journée', () => {
  expect(new Set(ASTUCES.map((a) => a.titre)).size).toBe(ASTUCES.length);
  for (const s of ['lecture', 'rythme', 'piano', 'travail', 'morceaux', 'chantiers', 'transcrire', 'cours', 'culture', 'oreille'] as const) expect(astucesDe([s]).length).toBeGreaterThan(0);
  const matin = new Date(2026, 11, 18, 8), soir = new Date(2026, 11, 18, 22), demain = new Date(2026, 11, 19, 8);
  expect(astuceDuJour(ASTUCES, matin)).toBe(astuceDuJour(ASTUCES, soir));
  expect(astuceDuJour(ASTUCES, demain)).not.toBe(astuceDuJour(ASTUCES, matin));
  // en 40 jours, on voit les 40 astuces
  expect(new Set(Array.from({ length: ASTUCES.length }, (_, k) => astuceDuJour(ASTUCES, new Date(2026, 0, 1 + k)))).size).toBe(ASTUCES.length);
});

it('astuce du jour : « une autre astuce » en montre une autre', () => {
  render(<AstuceDuJour />);
  const t1 = screen.getByRole('region', { name: /astuce du jour/i }).querySelector('h2')!.textContent;
  fireEvent.click(screen.getByRole('button', { name: /une autre astuce/i }));
  expect(screen.getByRole('region', { name: /astuce du jour/i }).querySelector('h2')!.textContent).not.toBe(t1);
});

it('conseils : un conseil du sujet, et un autre à la demande', () => {
  render(<Conseils sujets={['transcrire']} />);
  const box = screen.getByRole('complementary', { name: /conseil/i });
  const avant = box.textContent;
  fireEvent.click(screen.getByRole('button', { name: /un autre conseil/i }));
  expect(box.textContent).not.toBe(avant);
  expect(astucesDe(['transcrire']).some((a) => box.textContent!.includes(a.titre))).toBe(true);
});

it('première visite : montrée une fois, puis plus après « J’ai compris »', () => {
  localStorage.clear();
  const { unmount } = render(<PremiereVisite id="essai" titre="Bienvenue" lignes={['un', 'deux', 'trois']} />);
  expect(screen.getAllByRole('listitem').length).toBe(3);
  fireEvent.click(screen.getByRole('button', { name: /j’ai compris/i }));
  expect(screen.queryByText('Bienvenue')).toBeNull();
  unmount();
  render(<PremiereVisite id="essai" titre="Bienvenue" lignes={['un']} />);
  expect(screen.queryByText('Bienvenue')).toBeNull();
});
