import { render } from '@testing-library/react';
import { QuestionView } from './QuestionView';
import { GAMME_GENERATORS } from '../generators/gammes';
import { seededRng } from '../../exercise/testRng';

vi.mock('../../audio/piano', () => ({ playNote: vi.fn(), releaseNote: vi.fn(), unlockAudio: vi.fn(), loadPiano: vi.fn(() => Promise.resolve()) }));

it.each(Object.keys(GAMME_GENERATORS))('%s : la question s’affiche (portée avec armure comprise)', (id) => {
  const rng = seededRng(11);
  for (let i = 0; i < 6; i++) {
    const q = GAMME_GENERATORS[id as keyof typeof GAMME_GENERATORS](rng);
    const { container, unmount } = render(<QuestionView question={q} onAnswer={() => {}} />);
    expect(container.textContent).toContain(q.enonce.slice(0, 12));
    if (q.portee?.armure) expect(container.querySelectorAll('text.armure').length).toBe(Math.abs(q.portee.armure));
    unmount();
  }
});
