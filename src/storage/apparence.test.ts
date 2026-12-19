import { APPARENCE_DEFAUT, appliquerApparence, ecouterApparence, ecrireApparence, lireApparence } from './apparence';

beforeEach(() => { localStorage.clear(); document.documentElement.removeAttribute('style'); delete document.documentElement.dataset.bande; });

it('par défaut : couleurs du thème, bande visible, taille normale, sans nom des notes', () => {
  expect(lireApparence()).toEqual(APPARENCE_DEFAUT);
  expect(APPARENCE_DEFAUT).toMatchObject({ active: null, bande: true, zoom: 1, noms: false });
});

it('valeurs abîmées : couleurs refusées, taille ramenée dans les bornes', () => {
  localStorage.setItem('solfege.apparence', JSON.stringify({ active: 'rouge', juste: '#12AB34', zoom: 9, bande: false, noms: 'oui' }));
  expect(lireApparence()).toEqual({ active: null, juste: '#12ab34', fausse: null, bande: false, zoom: 1.6, noms: false });
  localStorage.setItem('solfege.apparence', '{pas du json');
  expect(lireApparence()).toEqual(APPARENCE_DEFAUT);
});

it('écrire : enregistre, pose les couleurs sur la page, prévient les pages ouvertes ; revenir au défaut les retire', () => {
  const vu = vi.fn();
  const fin = ecouterApparence(vu);
  ecrireApparence({ ...APPARENCE_DEFAUT, active: '#1f6feb', fausse: '#a4161a', bande: false });
  const s = document.documentElement.style;
  expect(s.getPropertyValue('--note-active')).toBe('#1f6feb');
  expect(s.getPropertyValue('--note-err')).toBe('#a4161a');
  expect(s.getPropertyValue('--note-ok')).toBe('');
  expect(document.documentElement.dataset.bande).toBe('non');
  expect(lireApparence().active).toBe('#1f6feb');
  expect(vu).toHaveBeenCalledTimes(1);
  appliquerApparence(APPARENCE_DEFAUT);
  expect(s.getPropertyValue('--note-active')).toBe('');
  expect(document.documentElement.dataset.bande).toBe('oui');
  fin();
});
