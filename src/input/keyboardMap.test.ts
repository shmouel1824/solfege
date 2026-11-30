import { keyToMidi } from './keyboardMap';
it('rangée du milieu = touches blanches', () => {
  expect(keyToMidi('KeyA', 60)).toBe(60);
  expect(keyToMidi('KeyS', 60)).toBe(62);
  expect(keyToMidi('KeyK', 60)).toBe(72);
  expect(keyToMidi('Semicolon', 60)).toBe(76);
});
it('rangée du haut = touches noires', () => {
  expect(keyToMidi('KeyW', 60)).toBe(61);
  expect(keyToMidi('KeyT', 60)).toBe(66);
  expect(keyToMidi('KeyR', 60)).toBeNull();
});
it('ignore les autres touches', () => expect(keyToMidi('Digit1', 60)).toBeNull());
